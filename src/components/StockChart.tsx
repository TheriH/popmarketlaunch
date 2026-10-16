import React, { useState } from 'react';
import { PublicFigure } from '../types';

interface StockChartProps {
  figure: PublicFigure;
  height?: number;
  showCandles?: boolean;
}

export const StockChart: React.FC<StockChartProps> = ({
  figure,
  height = 260,
  showCandles = false,
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [chartType, setChartType] = useState<'line' | 'candle'>(
    showCandles ? 'candle' : 'line'
  );

  const prices = figure.historicalPrices;
  const isRising = figure.change24h >= 0;
  // Graph line color: Market teal for rise (#2DD4BF), Warning coral for fall (#FF6B6B)
  const strokeColor = isRising ? '#2DD4BF' : '#FF6B6B';
  const avatarBorderColor = isRising ? '#2DD4BF' : '#E21D48';

  const minPrice = Math.min(...prices) * 0.98;
  const maxPrice = Math.max(...prices) * 1.02;
  const range = maxPrice - minPrice || 1;

  // Chart coordinates
  const width = 640;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const points = prices.map((price, idx) => {
    const x = paddingX + (idx / (prices.length - 1)) * chartWidth;
    const y = height - paddingY - ((price - minPrice) / range) * chartHeight;
    return { x, y, price };
  });

  const pathD = points.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  // Last point is the tail of the graph where figure's avatar sits
  const lastPoint = points[points.length - 1];

  const activePoint =
    hoverIndex !== null && points[hoverIndex] ? points[hoverIndex] : lastPoint;

  return (
    <div className="w-full rounded-2xl bg-[#1A0D17] p-5 shadow-2xl border border-[#7C1D5C]/50 text-[#FFFAF1] select-none">
      {/* Chart Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#7C1D5C]/30">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={figure.avatar}
              alt={figure.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 shadow-lg"
              style={{ borderColor: avatarBorderColor }}
            />
            <div
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#1A0D17] flex items-center justify-center text-[9px] font-bold ${
                isRising ? 'bg-[#2DD4BF] text-[#11070D]' : 'bg-[#E21D48] text-[#FFFAF1]'
              }`}
            >
              {isRising ? '▲' : '▼'}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-[#FFFAF1]">
                {figure.name}
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#11070D] text-[#D4AF37] border border-[#D4AF37]/30">
                ${figure.ticker}
              </span>
              <span className="text-xs text-[#D4AF37] font-medium hidden sm:inline">
                {figure.category}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs mt-0.5">
              <span className="font-mono font-bold text-lg text-[#FFFAF1]">
                Ᵽ {activePoint.price.toFixed(2)}
              </span>
              <span
                className={`font-mono font-bold px-1.5 py-0.5 rounded text-xs ${
                  isRising ? 'bg-[#2DD4BF]/15 text-[#2DD4BF]' : 'bg-[#FF6B6B]/15 text-[#FF6B6B]'
                }`}
              >
                {isRising ? '+' : ''}
                {figure.change24h.toFixed(2)}%
              </span>
              <span className="text-[11px] text-[#FFFAF1]/50 font-mono">24h Hollywood Volume</span>
            </div>
          </div>
        </div>

        {/* View Switcher: Line / Candlestick */}
        <div className="flex items-center gap-1 bg-[#11070D] p-1 rounded-xl text-xs font-medium border border-[#7C1D5C]/40">
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1 rounded-lg transition-all ${
              chartType === 'line'
                ? 'bg-[#7C1D5C] text-[#FFFAF1] shadow font-bold border border-[#D4AF37]/40'
                : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
            }`}
          >
            Line
          </button>
          <button
            onClick={() => setChartType('candle')}
            className={`px-3 py-1 rounded-lg transition-all ${
              chartType === 'candle'
                ? 'bg-[#7C1D5C] text-[#FFFAF1] shadow font-bold border border-[#D4AF37]/40'
                : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
            }`}
          >
            Candles
          </button>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative mt-2 overflow-hidden bg-[#11070D]/60 rounded-xl border border-[#7C1D5C]/20" style={{ height }}>
        {chartType === 'line' ? (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-full overflow-visible"
            onMouseLeave={() => setHoverIndex(null)}
          >
            <defs>
              <linearGradient
                id={`gradient-hwood-${figure.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
                <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            {[0.25, 0.5, 0.75].map((pct) => {
              const y = paddingY + chartHeight * pct;
              const val = maxPrice - pct * range;
              return (
                <g key={pct}>
                  <line
                    x1={paddingX}
                    y1={y}
                    x2={width - paddingX}
                    y2={y}
                    stroke="#7C1D5C"
                    strokeOpacity="0.25"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingX - 8}
                    y={y + 4}
                    fill="#D4AF37"
                    fontSize="10"
                    textAnchor="end"
                    fontFamily="monospace"
                    opacity="0.8"
                  >
                    Ᵽ{val.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* Area fill */}
            <path
              d={`${pathD} L ${lastPoint.x} ${height - paddingY} L ${
                points[0].x
              } ${height - paddingY} Z`}
              fill={`url(#gradient-hwood-${figure.id})`}
            />

            {/* Main Graph Line (Teal for rise, Coral for fall) */}
            <path
              d={pathD}
              fill="none"
              stroke={strokeColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Hover Guides */}
            {hoverIndex !== null && points[hoverIndex] && (
              <g>
                <line
                  x1={points[hoverIndex].x}
                  y1={paddingY}
                  x2={points[hoverIndex].x}
                  y2={height - paddingY}
                  stroke="#F5C451"
                  strokeDasharray="3 3"
                  strokeOpacity="0.7"
                />
                <circle
                  cx={points[hoverIndex].x}
                  cy={points[hoverIndex].y}
                  r="6"
                  fill={strokeColor}
                  stroke="#FFFAF1"
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Invisible mouse capture zones */}
            {points.map((pt, idx) => (
              <rect
                key={idx}
                x={pt.x - chartWidth / points.length / 2}
                y={0}
                width={chartWidth / points.length}
                height={height}
                fill="transparent"
                onMouseEnter={() => setHoverIndex(idx)}
                className="cursor-crosshair"
              />
            ))}

            {/* Circular Profile Picture AT THE TAIL of the graph (POP Market Signature Spec) */}
            <g transform={`translate(${lastPoint.x}, ${lastPoint.y})`}>
              {/* Outer pulse ring */}
              <circle
                r="19"
                fill={strokeColor}
                opacity="0.25"
                className="animate-ping"
              />
              {/* Circular border */}
              <circle
                r="16"
                fill="#1A0D17"
                stroke={avatarBorderColor}
                strokeWidth="3"
              />
              <clipPath id={`avatar-clip-${figure.id}`}>
                <circle r="14" cx="0" cy="0" />
              </clipPath>
              <image
                href={figure.avatar}
                x="-14"
                y="-14"
                width="28"
                height="28"
                clipPath={`url(#avatar-clip-${figure.id})`}
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </svg>
        ) : (
          /* Candlestick Mode */
          <div className="w-full h-full flex items-end justify-between px-6 py-4">
            {figure.candleData.map((candle, idx) => {
              const isGreen = candle.close >= candle.open;
              const candleColor = isGreen ? '#2DD4BF' : '#FF6B6B';
              const candleHeight = Math.max(
                Math.abs(candle.close - candle.open) * 4,
                8
              );
              const wickHeight = Math.max((candle.high - candle.low) * 4, 16);

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center flex-1 group relative cursor-pointer"
                >
                  {/* Wick */}
                  <div
                    className="w-[2px]"
                    style={{
                      height: `${wickHeight}px`,
                      backgroundColor: candleColor,
                    }}
                  />
                  {/* Body */}
                  <div
                    className="w-8 rounded-sm my-[-8px] transition-transform group-hover:scale-110 shadow-sm"
                    style={{
                      height: `${candleHeight}px`,
                      backgroundColor: candleColor,
                    }}
                  />
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 bg-[#1A0D17] text-[#FFFAF1] text-[10px] p-2 rounded-lg border border-[#7C1D5C] shadow-xl whitespace-nowrap z-20 pointer-events-none font-mono">
                    <div className="text-[#D4AF37] font-bold">Time: {candle.timestamp}</div>
                    <div>Open: Ᵽ{candle.open}</div>
                    <div>High: Ᵽ{candle.high}</div>
                    <div>Low: Ᵽ{candle.low}</div>
                    <div>Close: Ᵽ{candle.close}</div>
                  </div>
                  <span className="text-[10px] text-[#FFFAF1]/50 font-mono mt-2">
                    {candle.timestamp}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Chart Footer Indicator */}
      <div className="flex items-center justify-between pt-3 border-t border-[#7C1D5C]/30 text-[11px] font-mono text-[#FFFAF1]/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          <span>Tail Anchor: Live Cultural Valuation Node</span>
        </div>
        <span className="text-[#2DD4BF] font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-ping" />
          Live Hollywood Sentiment Feed
        </span>
      </div>
    </div>
  );
};
