import { Section, SectionHeading } from "../ui/Section";
import { Network, Database, GitBranch, Lock, Monitor, Share2 } from "lucide-react";
import { motion } from "motion/react";

export function SemanticGraph() {
  return (
    <Section id="semantic-graph" className="bg-white">
      <SectionHeading
        pill="CORE MOAT"
        title="业务语义图谱"
        subtitle="平台未来的核心壁垒与最重要的基础设施。不仅记录数据结构，更记录“企业如何理解数据”，为 AI 提供长期业务上下文。"
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-16">
        <GraphNode 
          icon={<Database className="w-5 h-5 text-blue-600" />}
          title="数据关系"
          example="订单表 → 缴费表"
          delay={0.1}
        />
        <GraphNode 
          icon={<GitBranch className="w-5 h-5 text-indigo-600" />}
          title="流程关系"
          example="提交报名 → 审批 → 缴费"
          delay={0.2}
        />
        <GraphNode 
          icon={<Lock className="w-5 h-5 text-amber-500" />}
          title="权限关系"
          example="财务只能查看缴费字段"
          delay={0.3}
        />
        <GraphNode 
          icon={<Monitor className="w-5 h-5 text-emerald-600" />}
          title="页面关系"
          example="招生驾驶舱引用学员表"
          delay={0.4}
        />
        <GraphNode 
          icon={<Share2 className="w-5 h-5 text-purple-600" />}
          title="业务语义关系"
          example="“报名”是业务动作"
          highlight
          delay={0.5}
        />
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-indigo-50/50 border border-slate-200 shadow-sm rounded-3xl p-8 md:p-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">
            <Network className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-heading font-medium text-slate-900">图谱的核心价值：AI 系统演化能力</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-600 leading-relaxed mb-6">
              图谱不仅用于展示展示，更重要的是作为 AI 的长期上下文。<br/>
              实现 <strong className="text-slate-900 font-medium">系统持续演化 (1 → N)</strong>，而不是一次性生成 Demo。
            </p>
            <div className="space-y-3">
              <CheckItem text="理解已有系统与历史设计" />
              <CheckItem text="理解数据关系与业务边界" />
              <CheckItem text="理解组织权限结构" />
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-sm font-medium text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              增量式修改场景示例
            </h4>
            <div className="opacity-90">
              <div className="text-sm text-slate-600 mb-2">用户指令：<span className="text-slate-800 font-medium">“新增退费流程”</span></div>
              <ul className="text-xs text-slate-500 space-y-2 font-mono">
                <li>&gt; 检索: 已有缴费表</li>
                <li>&gt; 检索: 已有审批流与财务角色</li>
                <li>&gt; 动作: 基于图谱增量更新关联节点</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function GraphNode({ icon, title, example, highlight = false, delay }: { icon: React.ReactNode, title: string, example: string, highlight?: boolean, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`p-6 rounded-2xl border bg-white shadow-sm ${highlight ? 'border-indigo-300 ring-1 ring-indigo-500/10 relative overflow-hidden' : 'border-slate-200'}`}
    >
      {highlight && <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-[20px] rounded-full" />}
      <div className="mb-4">{icon}</div>
      <h4 className="text-sm font-medium text-slate-800 mb-2">{title}</h4>
      <div className="text-xs text-slate-600 font-mono bg-slate-50 p-2 rounded border border-slate-100">{example}</div>
    </motion.div>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-700">
      <div className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs">
        ✓
      </div>
      {text}
    </div>
  );
}
