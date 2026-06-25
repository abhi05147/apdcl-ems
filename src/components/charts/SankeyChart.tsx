import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as d3 from 'd3';
import { getStateColor } from '../../utils/colorScale';
import type { SubstationData } from '../../types';

interface Props {
  esdName: string;
  esdInput: number;
  tdLoss: number;
  substations: SubstationData[];
  navigateBase: string;
}

export default function SankeyChart({ esdName, esdInput, tdLoss, substations, navigateBase }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!svgRef.current) return;
    const el = svgRef.current;
    const container = el.parentElement!;
    const { width: W, height: H } = container.getBoundingClientRect();

    // Guard: need real dimensions and valid data
    if (W < 10 || H < 10 || substations.length === 0 || esdInput <= 0) {
      d3.select(el).selectAll('*').remove();
      el.setAttribute('width', String(W || 0));
      el.setAttribute('height', String(H || 0));
      if (substations.length === 0 || esdInput <= 0) {
        const svg = d3.select(el);
        svg.append('text')
          .attr('x', W / 2).attr('y', H / 2)
          .attr('text-anchor', 'middle').attr('font-size', 13).attr('fill', '#9ca3af')
          .text('No substation data available for this ESD');
      }
      return;
    }

    d3.select(el).selectAll('*').remove();
    el.setAttribute('width', String(W));
    el.setAttribute('height', String(H));

    const svg = d3.select(el);
    const pad = { top: 40, bottom: 40, left: 60, right: 160 };
    const drawW = W - pad.left - pad.right;
    const drawH = H - pad.top - pad.bottom;

    const g = svg.append('g').attr('transform', `translate(${pad.left},${pad.top})`);

    // Layout constants
    const nodeW = 28;
    const sourceX = 0;
    const lossX = drawW * 0.42;
    const targetX = drawW * 0.7;
    const totalBilled = substations.reduce((s, ss) => s + ss.energyBilled, 0);

    // Y scale — map energy to pixel height
    const yScale = d3.scaleLinear().domain([0, esdInput]).range([0, drawH]);

    // Source node (ESD)
    const srcH = yScale(esdInput);
    const srcY = (drawH - srcH) / 2;

    // Loss node
    const lossH = yScale(tdLoss);
    const lossY = 0;

    // Substation nodes — stacked, proportional to billed energy
    // tdLoss + sum(ss.energyBilled) = esdInput so heights fill drawH exactly
    let curY = yScale(tdLoss);
    const ssNodes = substations.map(ss => {
      const nh = yScale(ss.energyBilled);
      const node = { ss, y: curY, h: nh };
      curY += nh;
      return node;
    });

    // Background
    g.append('rect').attr('x', -pad.left).attr('y', -pad.top).attr('width', W).attr('height', H)
      .attr('fill', '#fafafa');

    // Draw flow bands from source to each substation
    ssNodes.forEach(({ ss, y, h }) => {
      const color = getStateColor(ss.atcLoss);
      const x0 = sourceX + nodeW;
      const x1 = targetX;

      // Simple curved path: source right-edge → target left-edge
      const srcMidY = y; // align top of SS band
      const path = d3.path();
      path.moveTo(x0, srcMidY);
      path.bezierCurveTo(x0 + (x1 - x0) * 0.45, srcMidY, x0 + (x1 - x0) * 0.55, y, x1, y);
      path.lineTo(x1, y + h);
      path.bezierCurveTo(x0 + (x1 - x0) * 0.55, y + h, x0 + (x1 - x0) * 0.45, srcMidY + h, x0, srcMidY + h);
      path.closePath();

      g.append('path').attr('d', path.toString())
        .attr('fill', color).attr('opacity', 0.18);
    });

    // Loss band from source to loss node
    const lossPath = d3.path();
    lossPath.moveTo(sourceX + nodeW, srcY);
    lossPath.bezierCurveTo(sourceX + nodeW + drawW * 0.2, srcY, lossX - drawW * 0.05, lossY, lossX, lossY);
    lossPath.lineTo(lossX, lossY + lossH);
    lossPath.bezierCurveTo(lossX - drawW * 0.05, lossY + lossH, sourceX + nodeW + drawW * 0.2, srcY + lossH, sourceX + nodeW, srcY + lossH);
    lossPath.closePath();
    g.append('path').attr('d', lossPath.toString()).attr('fill', '#ef4444').attr('opacity', 0.15);

    // Source node rectangle
    g.append('rect').attr('x', sourceX).attr('y', srcY).attr('width', nodeW).attr('height', srcH)
      .attr('fill', '#1d4ed8').attr('rx', 4);
    g.append('text').attr('x', sourceX + nodeW + 8).attr('y', srcY + srcH / 2 - 6)
      .attr('font-size', 13).attr('font-weight', '600').attr('fill', '#374151').text(esdName);
    g.append('text').attr('x', sourceX + nodeW + 8).attr('y', srcY + srcH / 2 + 10)
      .attr('font-size', 11).attr('fill', '#9ca3af').text(`${esdInput.toFixed(2)} MU input`);

    // Loss node rectangle
    g.append('rect').attr('x', lossX).attr('y', lossY).attr('width', nodeW + 40).attr('height', lossH)
      .attr('fill', '#ef4444').attr('rx', 4);
    g.append('text').attr('x', lossX + nodeW / 2 + 20).attr('y', lossY + lossH / 2 - 7)
      .attr('text-anchor', 'middle').attr('font-size', 12).attr('font-weight', '600').attr('fill', 'white').text('T&D Loss');
    g.append('text').attr('x', lossX + nodeW / 2 + 20).attr('y', lossY + lossH / 2 + 9)
      .attr('text-anchor', 'middle').attr('font-size', 11).attr('fill', '#fecaca').text(`${tdLoss.toFixed(2)} MU`);

    // Substation nodes
    ssNodes.forEach(({ ss, y, h }) => {
      const color = getStateColor(ss.atcLoss);
      const rect = g.append('rect')
        .attr('x', targetX).attr('y', y + 2).attr('width', nodeW + 90).attr('height', h - 4)
        .attr('fill', color).attr('rx', 4).style('cursor', 'pointer');

      g.append('text').attr('x', targetX + nodeW / 2 + 45).attr('y', y + h / 2 - 7)
        .attr('text-anchor', 'middle').attr('font-size', 12).attr('font-weight', '600').attr('fill', 'white')
        .attr('pointer-events', 'none').text(ss.name);
      g.append('text').attr('x', targetX + nodeW / 2 + 45).attr('y', y + h / 2 + 8)
        .attr('text-anchor', 'middle').attr('font-size', 11).attr('fill', 'rgba(255,255,255,0.85)')
        .attr('pointer-events', 'none').text(`${ss.energyInput.toFixed(1)} MU · AT&C ${ss.atcLoss.toFixed(1)}%`);

      // AT&C loss label to the right
      g.append('text').attr('x', targetX + nodeW + 95).attr('y', y + h / 2 + 5)
        .attr('font-size', 12).attr('font-weight', '700').attr('fill', color).text(`${ss.atcLoss.toFixed(1)}% loss`);

      rect.on('click', () => navigate(`${navigateBase}/${ss.id}`));
      rect.on('mouseover', function () { d3.select(this).attr('opacity', 0.8); });
      rect.on('mouseout', function () { d3.select(this).attr('opacity', 1); });
    });

    // Billed label on far right
    g.append('text').attr('x', W - pad.left - pad.right + 20).attr('y', drawH / 2 - 8)
      .attr('font-size', 13).attr('font-weight', '700').attr('fill', '#15803d').text('Billed');
    g.append('text').attr('x', W - pad.left - pad.right + 20).attr('y', drawH / 2 + 10)
      .attr('font-size', 12).attr('fill', '#15803d').text(`${totalBilled.toFixed(2)} MU`);

    // Footer note
    svg.append('text').attr('x', W / 2).attr('y', H - 10).attr('text-anchor', 'middle')
      .attr('font-size', 11).attr('fill', '#9ca3af')
      .text('Band width proportional to energy volume · Click S/S block to view feeders');
  }, [substations, esdName, esdInput, tdLoss, navigate, navigateBase]);

  return (
    <div className="w-full h-full overflow-hidden">
      <svg ref={svgRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
