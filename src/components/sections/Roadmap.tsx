import { Section, SectionHeading } from "../ui/Section";
import { CheckCircle2, ChevronRight } from "lucide-react";

export function Roadmap() {
  const roadmapStages = [
    {
      phase: "01",
      title: "AI 建模助手",
      objective: "AI 分析业务，自动生成表结构、关系与流程建议。",
      type: "AI 生成 + 用户确认"
    },
    {
      phase: "02",
      title: "AI 自动搭建",
      objective: "自动在平台建表、配置流程、创建页面与权限视图。",
      type: "零手工配置"
    },
    {
      phase: "03",
      title: "AI 应用包生成",
      objective: "“一句话生成完整业务系统”。",
      type: "黑盒级可用方案打包"
    },
    {
      phase: "04",
      title: "AI 运行时自治",
      objective: "自动发现流程瓶颈、冗余表、权限问题，推荐优化并生成报表。",
      type: "AI 持续运营"
    }
  ];

  return (
    <Section id="roadmap" className="bg-white">
      <SectionHeading
        pill="ROADMAP"
        title="阶段性建设路线"
        subtitle="稳步从“辅助工具”跨越到“持续自治运营平台”。"
      />

      <div className="relative border-l border-slate-200 ml-6 md:ml-12 pl-8 md:pl-16 space-y-16">
        {roadmapStages.map((stage, idx) => (
          <div key={idx} className="relative">
            {/* Timeline dot */}
            <div className="absolute -left-[41px] md:-left-[73px] top-1 w-4 h-4 rounded-full bg-white border-2 border-indigo-500 ring-4 ring-indigo-500/10" />
            
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 hover:border-indigo-300 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl font-heading font-medium text-slate-500">
                    {idx === 0 ? "第一阶段" : idx === 1 ? "第二阶段" : idx === 2 ? "第三阶段" : "第四阶段"}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                  <h3 className="text-xl font-heading font-medium text-slate-900">{stage.title}</h3>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-indigo-50 border border-indigo-100 text-xs text-indigo-700 font-mono">
                  <CheckCircle2 className="w-3 h-3" />
                  {stage.type}
                </div>
              </div>
              
              <p className="text-slate-600 leading-relaxed text-sm">
                目标：{stage.objective}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-1 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-purple-100 to-slate-100 relative">
        <div className="absolute inset-0 blur-3xl bg-indigo-500/5 rounded-[2rem] -z-10" />
        <div className="bg-white rounded-[1.8rem] p-10 md:p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/80">
          <h2 className="text-3xl md:text-5xl font-heading font-medium text-slate-900 mb-6">
            AI Native Enterprise Application Platform
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto border-t border-slate-100 pt-6 mt-6">
            让企业系统从“人工开发”彻底跨越到
            <strong className="text-indigo-600 font-medium px-2">“AI 协同持续演化”</strong>。
          </p>
        </div>
      </div>
    </Section>
  );
}
