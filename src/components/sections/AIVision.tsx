import { Section, SectionHeading } from "../ui/Section";
import { Brain, Cpu, PackageSearch } from "lucide-react";

export function AIVision() {
  return (
    <Section id="ai-vision" className="bg-slate-50">
      <SectionHeading
        pill="PHASE 02"
        title="AI Native 平台升级目标"
        subtitle="AI 不仅仅是辅助页面生成，而是理解业务、设计系统、编排能力、生成应用并持续优化。"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mt-12">
        {/* Left Col: Architecture Pipeline */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-purple-500/5 rounded-3xl border border-slate-200 -z-10" />
          
          <div className="flex flex-col gap-4 p-8">
            <PipelineStep number="01" title="自然语言业务需求" desc="“我要做一个招生系统”" />
            <div className="h-6 w-px bg-slate-300 mx-auto" />
            
            <PipelineStep number="02" title="AI 业务理解层" desc="自动识别实体、角色与流程" active />
            <div className="h-6 w-px bg-slate-300 mx-auto" />
            
            <PipelineStep number="03" title="业务语义图谱层" desc="记录企业如何理解数据" active />
            <div className="h-6 w-px bg-slate-300 mx-auto" />
            
            <PipelineStep number="04" title="AI 编排执行层" desc="自然语言转 AI DSL，连接平台执行器" />
            <div className="h-6 w-px bg-slate-300 mx-auto" />
            
            <div className="border border-slate-200 rounded-xl p-4 text-center bg-white shadow flex flex-col justify-center">
              <span className="text-sm font-medium text-slate-800">业务系统应用包 (BSP)</span>
            </div>
          </div>
        </div>

        {/* Right Col: Details */}
        <div className="space-y-8">
          <DetailCard
            icon={<Brain className="w-5 h-5 text-indigo-600" />}
            title="AI 业务理解能力"
            description="准确拆解自然语言输入中的核心要素。"
          >
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500 mb-1">业务实体</div>
                <div className="text-sm text-slate-800">学员、课程、缴费</div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500 mb-1">业务角色</div>
                <div className="text-sm text-slate-800">招生老师、财务、教务</div>
              </div>
            </div>
          </DetailCard>

          <DetailCard
            icon={<Cpu className="w-5 h-5 text-fuchsia-600" />}
            title="AI 执行能力设计"
            description="AI 不直接操作数据库，而是生成可审计的 DSL 执行指令。"
          >
             <pre className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200 font-mono text-xs text-slate-600 overflow-x-auto">
{`{
  "action": "create_form",
  "name": "学生表"
}`}
             </pre>
             <div className="mt-3 flex gap-2 flex-wrap text-xs text-slate-600">
                <span className="px-2 py-1 bg-white border border-slate-200 rounded">可审计</span>
                <span className="px-2 py-1 bg-white border border-slate-200 rounded">可回滚</span>
                <span className="px-2 py-1 bg-white border border-slate-200 rounded">可预览</span>
             </div>
          </DetailCard>

          <DetailCard
            icon={<PackageSearch className="w-5 h-5 text-emerald-600" />}
            title="应用包架构 (BSP)"
            description="最终生成完整业务解决方案并统一入口，而非散乱资源。"
          />
        </div>
      </div>
    </Section>
  );
}

function PipelineStep({ number, title, desc, active = false }: { number: string, title: string, desc: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border bg-white shadow-sm ${active ? 'border-indigo-200 ring-1 ring-indigo-500/10' : 'border-slate-200'}`}>
      <div className={`font-mono text-sm w-8 h-8 rounded-full flex items-center justify-center border ${active ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
        {number}
      </div>
      <div>
        <h4 className={`text-sm font-medium ${active ? 'text-indigo-900' : 'text-slate-800'}`}>{title}</h4>
        <p className="text-xs text-slate-500 mt-1">{desc}</p>
      </div>
    </div>
  );
}

function DetailCard({ icon, title, description, children }: { icon: React.ReactNode, title: string, description: string, children?: React.ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
          {icon}
        </div>
        <h3 className="text-lg font-heading font-medium text-slate-900">{title}</h3>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      {children}
    </div>
  );
}
