import { Section, SectionHeading } from "../ui/Section";
import { Database, GitMerge, Layout, ShieldCheck, Cog } from "lucide-react";

export function CurrentArchitecture() {
  return (
    <Section id="current-architecture" className="bg-white border-y border-slate-200">
      <SectionHeading
        pill="PHASE 01"
        title="当前平台能力结构"
        subtitle="平台已经不再是单一的“低代码平台”，而是逐步演化为企业应用基座与编排平台。形成完整的三层业务架构。"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Layer 1: Data */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-indigo-300 transition-colors shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
            <Database className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-heading font-medium text-slate-900 mb-4">数据存储层</h3>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            由表单应用与审批应用构成，管理数据存储、字段、权限与数据关系。
          </p>
          
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-medium text-slate-800">权限组视图 (核心)</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              同一底层表建立多个业务视图。业务差异不再依赖重复建表，大幅减少系统复杂度。
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono bg-slate-50 p-2 rounded border border-slate-100">
                <span className="text-slate-700">招生视图</span>
                <span className="text-slate-500">负责学员 / 基础信息</span>
              </div>
              <div className="flex justify-between text-xs font-mono bg-slate-50 p-2 rounded border border-slate-100">
                <span className="text-slate-700">财务视图</span>
                <span className="text-slate-500">全部缴费 / 缴费字段</span>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Flow */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-blue-300 transition-colors shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
            <GitMerge className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-heading font-medium text-slate-900 mb-4">数据流转层</h3>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            双引擎体系：业务流引擎与数据工厂。未来将融合为“业务流 + 数据计算融合架构”。
          </p>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <h4 className="text-sm font-medium text-slate-800 mb-2">事务型业务流</h4>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-600 opacity-80">
                <span>报名</span> <span className="text-slate-400">→</span> 
                <span>审批</span> <span className="text-slate-400">→</span> 
                <span>分班</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <h4 className="text-sm font-medium text-slate-800 mb-2">数据型计算流</h4>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-600 opacity-80">
                <span>订单表 + 缴费表</span> <span className="text-slate-400">→</span> 
                <span>汇总统计</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-700 mt-2 bg-blue-50 p-2 rounded-lg border border-blue-200">
              <Cog className="w-3 h-3" />
              <span>升级方向：数据工厂成为业务流的“计算节点”</span>
            </div>
          </div>
        </div>

        {/* Layer 3: Presentation */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:border-purple-300 transition-colors shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-6">
            <Layout className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-heading font-medium text-slate-900 mb-4">展示层</h3>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            由仪表盘、页面引擎和 AI 生成页面组成。不再只是静态页面，而是数据驱动业务工作台。
          </p>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm h-[190px] flex flex-col justify-center">
            <h4 className="text-sm font-medium text-purple-700 mb-3">AI 能力方向</h4>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside marker:text-purple-400">
              <li>自动生成仪表盘</li>
              <li>自动生成统计分析页面</li>
              <li>自动绑定已有业务数据</li>
            </ul>
            <div className="mt-4 text-xs text-slate-500 pt-4 border-t border-slate-100">
              核心：AI 生成页面直接连接平台已有数据与业务流。
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
