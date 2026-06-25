import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as d3 from 'd3';
import { getStateColor, STATE_LEGEND } from '../../utils/colorScale';

export interface BubbleNode {
  id: string;
  name: string;
  atcLoss: number;
  energyInput: number;
  navigateTo: string;
}

interface Props {
  nodes: BubbleNode[];
  avgAtcLoss: number;
  avgEnergyInput: number;
  xLabel?: string;
  yLabel?: string;
  title: string;
  subtitle: string;
}

export default function BubbleChart({ nodes, avgAtcLoss, avgEnergyInput, xLabel = 'AT&C Loss %', yLabel = 'Energy Input (MU)', title, subtitle }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;

    const el = svgRef.current;
    const container = el.parentElement!;
    const totalW = container.clientWidth;
    const totalH = container.clientHeight;
    const margin = { top: 30, right: 120, bottom: 60, left: 70 };
    const w = totalW - margin.left - margin.right;
    const h = totalH - margin.top - margin.bottom;

    d3.select(el).selectAll('*').remove();
    el.setAttribute('width', String(totalW));
    el.setAttribute('height', String(totalH));

    const svg = d3.select(el)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const xMax = Math.max(...nodes.map(n => n.atcLoss)) * 1.15;
    const yMax = Math.max(...nodes.map(n => n.energyInput)) * 1.18;
    const xScale = d3.scaleLinear().domain([0, xMax]).range([0, w]);
    const yScale = d3.scaleLinear().domain([0, yMax]).range([h, 0]);
    const rScale = d3.scaleSqrt().domain([0, Math.max(...nodes.map(n => n.energyInput))]).range([8, 48]);

    // Quadrant background
    const qColors = ['#f0fdf4', '#fff7ed', '#fff7ed', '#fef2f2'];
    const qDefs = [
      { x: 0, y: 0, w: xScale(avgAtcLoss), h: yScale(avgEnergyInput) },
      { x: xScale(avgAtcLoss), y: 0, w: w - xScale(avgAtcLoss), h: yScale(avgEnergyInput) },
      { x: 0, y: yScale(avgEnergyInput), w: xScale(avgAtcLoss), h: h - yScale(avgEnergyInput) },
      { x: xScale(avgAtcLoss), y: yScale(avgEnergyInput), w: w - xScale(avgAtcLoss), h: h - yScale(avgEnergyInput) },
    ];
    qDefs.forEach((q, i) => {
      svg.append('rect').attr('x', q.x).attr('y', q.y).attr('width', q.w).attr('height', q.h).attr('fill', qColors[i]);
    });

    // Quadrant labels
    const qlabels = [
      { text: 'High Input · Low Loss', x: 8, y: 16 },
      { text: 'High Input · High Loss', x: w - 8, y: 16, anchor: 'end' },
      { text: 'Low Input · Low Loss', x: 8, y: h - 8 },
      { text: 'Low Input · High Loss', x: w - 8, y: h - 8, anchor: 'end' },
    ];
    qlabels.forEach(ql => {
      svg.append('text').attr('x', ql.x).attr('y', ql.y).attr('text-anchor', ql.anchor ?? 'start')
        .attr('font-size', 10).attr('fill', '#9ca3af').text(ql.text);
    });

    // Average crosshairs
    svg.append('line').attr('x1', xScale(avgAtcLoss)).attr('x2', xScale(avgAtcLoss)).attr('y1', 0).attr('y2', h)
      .attr('stroke', '#9ca3af').attr('stroke-dasharray', '4,3').attr('stroke-width', 1);
    svg.append('line').attr('x1', 0).attr('x2', w).attr('y1', yScale(avgEnergyInput)).attr('y2', yScale(avgEnergyInput))
      .attr('stroke', '#9ca3af').attr('stroke-dasharray', '4,3').attr('stroke-width', 1);

    // Axes
    const xAxis = d3.axisBottom(xScale).tickFormat(d => `${d}%`).ticks(6);
    const yAxis = d3.axisLeft(yScale).ticks(6);
    svg.append('g').attr('transform', `translate(0,${h})`).call(xAxis)
      .selectAll('text').attr('font-size', 11).attr('fill', '#6b7280');
    svg.append('g').call(yAxis)
      .selectAll('text').attr('font-size', 11).attr('fill', '#6b7280');

    svg.append('text').attr('x', w / 2).attr('y', h + 44).attr('text-anchor', 'middle')
      .attr('font-size', 11).attr('fill', '#6b7280').text(xLabel);
    svg.append('text').attr('transform', 'rotate(-90)').attr('x', -h / 2).attr('y', -52)
      .attr('text-anchor', 'middle').attr('font-size', 11).attr('fill', '#6b7280').text(yLabel);

    // Tooltip div
    const tooltip = d3.select('body').selectAll<HTMLDivElement, unknown>('.bubble-tooltip')
      .data([null]).join('div').attr('class', 'bubble-tooltip')
      .style('position', 'fixed').style('pointer-events', 'none').style('opacity', '0')
      .style('background', 'white').style('border', '1px solid #e5e7eb').style('border-radius', '6px')
      .style('padding', '8px 10px').style('font-size', '11px').style('box-shadow', '0 2px 8px rgba(0,0,0,.12)')
      .style('z-index', '9999').style('max-width', '160px');

    // Bubbles
    const bubbles = svg.selectAll('.bubble').data(nodes).join('g').attr('class', 'bubble')
      .attr('transform', d => `translate(${xScale(d.atcLoss)},${yScale(d.energyInput)})`)
      .style('cursor', 'pointer');

    bubbles.append('circle')
      .attr('r', d => rScale(d.energyInput))
      .attr('fill', d => getStateColor(d.atcLoss))
      .attr('opacity', 0.85)
      .on('mouseover', function (_event, d) {
        d3.select(this).attr('opacity', 1).attr('stroke', '#333').attr('stroke-width', 1.5);
        tooltip.style('opacity', '1').html(
          `<strong>${d.name}</strong><br>AT&C: ${d.atcLoss.toFixed(1)}%<br>Input: ${d.energyInput.toLocaleString()} MU`
        );
      })
      .on('mousemove', (event) => {
        tooltip.style('left', `${event.clientX + 12}px`).style('top', `${event.clientY - 28}px`);
      })
      .on('mouseout', function () {
        d3.select(this).attr('opacity', 0.85).attr('stroke', 'none');
        tooltip.style('opacity', '0');
      })
      .on('click', (_e, d) => navigate(d.navigateTo));

    bubbles.append('text')
      .attr('text-anchor', 'middle').attr('dy', '0.35em')
      .attr('font-size', d => Math.min(11, rScale(d.energyInput) * 0.45))
      .attr('fill', 'white').attr('font-weight', '600').attr('pointer-events', 'none')
      .text(d => d.name.length > 10 ? d.name.slice(0, 9) + '…' : d.name);

    return () => { tooltip.remove(); };
  }, [nodes, avgAtcLoss, avgEnergyInput, navigate, xLabel, yLabel]);

  return (
    <div className="flex flex-col h-full">
      {/* Chart header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">{title}</span>
          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[11px] font-medium rounded-full">{subtitle}</span>
        </div>
        <span className="text-[10px] text-gray-400">X = AT&C Loss % · Y = Energy Input · Bubble = Input size</span>
      </div>

      {/* SVG chart */}
      <div className="flex-1 relative">
        <svg ref={svgRef} className="w-full h-full" />
      </div>

      {/* Legend + hint */}
      <div className="flex items-center justify-between px-4 pb-3">
        <div className="flex items-center gap-4">
          {STATE_LEGEND.map(l => (
            <span key={l.label} className="flex items-center gap-1 text-[11px] text-gray-600">
              <span className="inline-block w-3 h-3 rounded-full" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
        <span className="text-[10px] text-gray-400">Dashed lines = averages · Click a bubble to drill down</span>
      </div>
    </div>
  );
}
