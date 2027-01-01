import { Phone, MessageCircle, UserCheck } from 'lucide-react';
import { TEAM_CATEGORIES, buildCallUrl, buildWhatsAppUrl } from '../data/efexData';

export function KnowTheTeamSection() {
  return (
    <section
      id="team"
      className="relative bg-[#0a0d0b] border-t border-[#d4af6a]/20 py-20 sm:py-24 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
            Organising Committee
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#f5eedf]">
            Know the <span className="italic gold-text-gradient pr-1">Team</span>
          </h2>
        </div>

        <div className="space-y-10">
          {TEAM_CATEGORIES.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-[#d4af6a]/20">
                <span className="w-2 h-2 rotate-45 bg-[#d4af6a]" />
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#f5eedf]">
                  {category.title}
                </h3>
              </div>

              {category.members && category.members.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {category.members.map((member) => {
                    const callHref = member.verified ? buildCallUrl(member.phone) : null;
                    const waHref = member.verified ? buildWhatsAppUrl(member.phone) : null;
                    return (
                      <div
                        key={`${category.id}-${member.name}-${member.role}`}
                        className="deco-border rounded-2xl bg-gradient-to-br from-[#161213] via-[#101211] to-[#0c0e0d] p-5 flex flex-col justify-between gap-4"
                      >
                        <div>
                          <p className="font-display text-xl font-bold text-[#f5eedf]">
                            {member.name}
                          </p>
                          <p className="text-xs uppercase tracking-[0.14em] text-[#d4af6a] mt-1">
                            {member.role}
                          </p>
                          {member.phone && (
                            <p className="text-sm text-[#e0d6c2]/85 mt-2">
                              {member.phone}
                            </p>
                          )}
                        </div>

                        {(callHref || waHref) && (
                          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#d4af6a]/15">
                            {callHref && (
                              <a
                                href={callHref}
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1d2420] hover:bg-[#2a352f] border border-[#d4af6a]/25 text-[#f5ede0] px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
                              >
                                <Phone className="w-3.5 h-3.5 text-[#ebd096]" />
                                <span>Call</span>
                              </a>
                            )}
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5a1820] hover:bg-[#73212c] border border-[#d4af6a]/25 text-[#f5ede0] px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
                              >
                                <MessageCircle className="w-3.5 h-3.5 text-[#ebd096]" />
                                <span>WhatsApp</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#d4af6a]/28 bg-[#121011]/70 px-5 py-4 flex items-center gap-3 text-sm text-[#d9ceb8]/70">
                  <UserCheck className="w-4 h-4 text-[#d4af6a]/75 shrink-0" />
                  <span>Details pending confirmation.</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

