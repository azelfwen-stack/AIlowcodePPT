import { Section, SectionHeading } from "../ui/Section";
import { UserCog, Workflow, FileSpreadsheet, LayoutTemplate, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

export function AgentSystem() {
  const agents = [
    { icon: <FileSpreadsheet className="w-5 h-5 text-blue-600" />, name: "建模 Agent", desc: "设计底层数据结构与实体模型" },
    { icon: <Workflow className="w-5 h-5 text-indigo-600" />, name: "流程 Agent", desc: "编排与设计业务流转规则" },
    { icon: <Zap className="w-5 h-5 text-amber-500" />, name: "数据 Agent", desc: "设计复杂聚合逻辑与数据工厂任务" },
    { icon: <LayoutTemplate className="w-5 h-5 text-emerald-600" />, name: "页面 Agent", desc: "生成仪表盘与业务工作台 UI" },
    { icon: <Shield className="w-5 h-5 text-rose-500" />, name: "权限 Agent", desc: "设计并分配行列级权限与视图" },
    { icon: <UserCog className="w-5 h-5 text-purple-600" />, name: "优化 Agent", desc: "监控运行并在后台持续提出优化建议" },
  ];

  return (
    <Section id="agent-system" className="bg-slate-50 border-y border-slate-200">
      <SectionHeading
        pill="PHASE 03"
        title="企业业务 Agent 协作编排"
        subtitle="平台最终不仅是工具，而是自然形成的多 Agent 协作架构，让“造工具”的过程本身自动化。"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex items-start gap-4 p-6 bg-white border border-slate-200 shadow-sm rounded-2xl hover:border-indigo-300 transition-colors"
          >
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              {agent.icon}
            </div>
            <div>
              <h4 className="text-base font-medium text-slate-900 mb-1">{agent.name}</h4>
              <p className="text-sm text-slate-600">{agent.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
