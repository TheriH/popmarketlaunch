import React from 'react';
import { ParameterBreakdown } from '../types';
import { DollarSign, Newspaper, Users, Award } from 'lucide-react';

interface ValuationBreakdownProps {
  parameters: ParameterBreakdown;
  ticker: string;
}

export const ValuationBreakdown: React.FC<ValuationBreakdownProps> = ({
  parameters,
  ticker,
}) => {
  const items = [
    {
      title: '1st: Net Worth',
      weight: '30%',
      weightNum: 30,
      score: parameters.netWorth.score,
      valueHighlight: parameters.netWorth.valueString,
      icon: DollarSign,
      color: 'from-[#D4AF37] to-[#F5C451]',
      textColor: 'text-[#D4AF37]',
      borderColor: 'border-[#D4AF37]/40',
      description: parameters.netWorth.details,
      roleDescription: 'Monetary asset valuation minus liabilities; unassailable financial foundation.',
    },
    {
      title: '2nd: Social Opinion',
      weight: '20%',
      weightNum: 20,
      score: parameters.socialOpinion.score,
      valueHighlight: `${parameters.socialOpinion.sentimentLabel} (${parameters.socialOpinion.verifiedReportsCount} verified reports)`,
      icon: Newspaper,
      color: 'from-[#7C1D5C] to-[#E21D48]',
      textColor: 'text-[#FF6B6B]',
      borderColor: 'border-[#7C1D5C]/60',
      description: parameters.socialOpinion.details,
      roleDescription: 'Journalistic investigation and verified news frequency tracking global sentiment.',
    },
    {
      title: '3rd: Public Opinion',
      weight: '15%',
      weightNum: 15,
      score: parameters.publicOpinion.score,
      valueHighlight: `${parameters.publicOpinion.totalFollowers} followers · ${parameters.publicOpinion.approvalRate}% approval`,
      icon: Users,
      color: 'from-[#F5C451] to-[#D4AF37]',
      textColor: 'text-[#F5C451]',
      borderColor: 'border-[#F5C451]/40',
      description: parameters.publicOpinion.details,
      roleDescription: 'Mass audience devotion, social engagement ratio, and cultural conviction.',
    },
    {
      title: '4th: Comparable Achievements',
      weight: '35%',
      weightNum: 35,
      score: parameters.achievements.score,
      valueHighlight: parameters.achievements.headline,
      icon: Award,
      color: 'from-[#E21D48] to-[#7C1D5C]',
      textColor: 'text-[#E21D48]',
      borderColor: 'border-[#E21D48]/40',
      description: parameters.achievements.metrics.join(' · '),
      roleDescription: 'Irreplaceable domain milestones: Oscars, Grammys, World Cups, and Box Office records.',
    },
  ];

  const compositeScore = Math.round(
    parameters.netWorth.score * 0.3 +
      parameters.socialOpinion.score * 0.2 +
      parameters.publicOpinion.score * 0.15 +
      parameters.achievements.score * 0.35
  );

  return (
    <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 p-5 space-y-5 text-[#FFFAF1] shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#7C1D5C]/30">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#FFFAF1] tracking-tight">
              POP Market Valuation Algorithm
            </h3>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
              30 / 20 / 15 / 35 Formula
            </span>
          </div>
          <p className="text-xs text-[#FFFAF1]/70 mt-0.5">
            Strict multi-vector parameters determining the fair market price of ${ticker}.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#11070D] px-4 py-2 rounded-xl border border-[#D4AF37]/40">
          <div className="text-right">
            <div className="text-[10px] text-[#FFFAF1]/60 uppercase tracking-wider font-mono">
              Composite Hollywood Score
            </div>
            <div className="text-lg font-bold font-mono text-[#D4AF37]">
              {compositeScore} <span className="text-xs text-[#FFFAF1]/50">/ 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of the 4 Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl bg-[#11070D] border ${item.borderColor} space-y-3 relative overflow-hidden`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[#1A0D17] text-[#FFFAF1] border border-[#7C1D5C]/50">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#FFFAF1]">{item.title}</h4>
                    <span className="text-[11px] text-[#FFFAF1]/60">
                      Weight: <strong className={item.textColor}>{item.weight}</strong>
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-base font-bold text-[#FFFAF1]">
                    {item.score}
                  </span>
                  <span className="text-xs text-[#FFFAF1]/50 font-mono">/100</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#1A0D17] h-2 rounded-full overflow-hidden border border-[#7C1D5C]/30">
                <div
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.score}%` }}
                />
              </div>

              {/* Value Highlight */}
              <div className="text-xs font-semibold text-[#FFFAF1] bg-[#1A0D17] p-2.5 rounded-lg border border-[#7C1D5C]/40 truncate">
                {item.valueHighlight}
              </div>

              {/* Description */}
              <div className="text-[11px] text-[#FFFAF1]/80 leading-relaxed space-y-1">
                <p>{item.description}</p>
                <p className="text-[10px] text-[#D4AF37]/80 italic">{item.roleDescription}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
