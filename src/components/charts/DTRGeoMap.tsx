import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import * as d3 from 'd3';
import { getDTRColor, DTR_LEGEND } from '../../utils/colorScale';
import type { DTRData } from '../../types';

interface Props {
  dtrs: DTRData[];
  navigateBase: string;
}

export default function DTRGeoMap({ dtrs, navigateBase }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapRef.current || dtrs.length === 0) return;

    // Destroy previous map instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const centerLat = dtrs.reduce((s, d) => s + d.lat, 0) / dtrs.length;
    const centerLng = dtrs.reduce((s, d) => s + d.lng, 0) / dtrs.length;

    const map = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: true }).setView([centerLat, centerLng], 13);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    // D3 SVG overlay
    const svgLayer = L.svg().addTo(map);
    const pane = svgLayer.getPane()!;
    const svgEl = pane.querySelector('svg') as SVGSVGElement;
    const svg = d3.select(svgEl).attr('pointer-events', 'auto');
    const g = svg.append('g').attr('class', 'dtr-layer');

    const rScale = d3.scaleSqrt()
      .domain([0, Math.max(...dtrs.map(d => d.consumerCount))])
      .range([10, 30]);

    function projectPoint(lat: number, lng: number) {
      return map.latLngToLayerPoint(L.latLng(lat, lng));
    }

    function update() {
      g.selectAll('*').remove();

      // Feeder line (dashed polyline)
      const lineData = dtrs.map(d => projectPoint(d.lat, d.lng));
      const line = d3.line<{ x: number; y: number }>().x(p => p.x).y(p => p.y);
      g.append('path')
        .datum(lineData)
        .attr('d', line)
        .attr('fill', 'none')
        .attr('stroke', '#3b82f6')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '5,4')
        .attr('opacity', 0.7);

      // DTR bubbles
      dtrs.forEach(dtr => {
        const pt = projectPoint(dtr.lat, dtr.lng);
        const r = rScale(dtr.consumerCount);
        const color = getDTRColor(dtr.atcLoss);

        // Glow ring for high-loss DTRs
        if (dtr.atcLoss > 20) {
          g.append('circle').attr('cx', pt.x).attr('cy', pt.y).attr('r', r + 5)
            .attr('fill', color).attr('opacity', 0.15);
        }

        // Main bubble
        g.append('circle').attr('cx', pt.x).attr('cy', pt.y).attr('r', r)
          .attr('fill', color).attr('opacity', 0.88).attr('stroke', 'white').attr('stroke-width', 1.5)
          .style('cursor', 'pointer')
          .on('click', () => navigate(`${navigateBase}/${dtr.id}`))
          .on('mouseover', function () { d3.select(this).attr('opacity', 1).attr('stroke-width', 2.5); })
          .on('mouseout', function () { d3.select(this).attr('opacity', 0.88).attr('stroke-width', 1.5); });

        // Code label
        const code = dtr.code.replace('DTR-HJI-', '');
        g.append('text').attr('x', pt.x).attr('y', pt.y - 2)
          .attr('text-anchor', 'middle').attr('font-size', 9).attr('font-weight', '700')
          .attr('fill', 'white').attr('pointer-events', 'none').text(code);
        g.append('text').attr('x', pt.x).attr('y', pt.y + 8)
          .attr('text-anchor', 'middle').attr('font-size', 8).attr('fill', 'rgba(255,255,255,0.9)')
          .attr('pointer-events', 'none').text(`${dtr.atcLoss.toFixed(1)}%`);
      });
    }

    map.on('zoom move', update);
    update();

    return () => { map.remove(); mapInstanceRef.current = null; };
  }, [dtrs, navigate, navigateBase]);

  return (
    <div className="flex flex-col h-full">
      <div ref={mapRef} className="flex-1" style={{ minHeight: 0 }} />
      <div className="flex items-center justify-between px-3 py-1.5 bg-white border-t border-gray-100">
        <div className="flex items-center gap-3">
          {DTR_LEGEND.map(l => (
            <span key={l.label} className="flex items-center gap-1 text-[10px] text-gray-600">
              <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
        <span className="text-[10px] text-gray-400">Bubble size ∝ consumer count</span>
      </div>
    </div>
  );
}
