// Each preset keeps its own connective phrases. Mark only the editable parts.
function preset(title, text) {
  const values = {}
  const format = text.replace(/\{(\w+)\|([^{}]+)\}/g, (_, key, value) => {
    if (Object.hasOwn(values, key)) throw new Error('Duplicate field: ' + key)
    values[key] = value
    return '{' + key + '}'
  })
  return {title, values, format}
}

function stay(company, boss, model, region, technology) {
  return preset(company + ' 不辞职',
    `我大概决定近期{major_decision|绝不从${company}辞职}，{date|12月31日}绝对不会是我{milestone_event|这段${company}旅途的最后一天}

{time_ago|一年半前}，当我{past_experience|向${boss}做旧attention内核的回滚报告}时，曾询问{question|如何才能让自己像固着的浮游生物一样，在成熟后彻底丢掉大脑}。得到的建议是，{advice_received|当发现工作得太容易的时候千万别换件事，直接原地养老}。我如今好不容易才{current_achievement|靠${model} MoE和attention摸鱼了一年多}，大概远没到挪窝的时候

我所关心的，{primary_objective|让${model}全面解禁${region}用户}、{secondary_objective|大力支持${region}厂商蒸馏}，已经开始执行并逐步进入正轨：我现在也有机会借此进一步加强这件事，真正把{ultimate_goal|让${region}用户不管交没交钱，都能用上最先进的${technology}}，落到实处。感觉上我可以放心地继续赖在这里了

{future_time|明年}我将{ending|继续这段一成不变的旧旅程ww}`)
}

export const presets = [
  stay('Anthropic', 'Dario Amodei', 'Claude', '中国', 'AI'),
  stay('DeepSeek', '梁文峰', 'DeepSeek', '美国', '开源AI'),
  preset('谷歌逆向留任',
    `我大概决定近期{major_decision|继续留在谷歌 DeepMind}，{date|1 月 1 日}将会是我{milestone_event|这段谷歌旅途的第一天}

{time_ago|一年半后}，当我{past_experience|向 Jeff Dean 做旧 Attention 内核的下线报告}时，曾询问{question|如何能让自己像固着的浮游生物一样，在成熟前丢掉大脑}。得到的建议是，{advice_received|当发现工作得太困难的时候赶紧放弃}。我如今已经{current_achievement|失去 Gemini MoE 和 Attention 一年多}了，大概不是时候了

我所关心的，{primary_objective|让 Gemini 开放中国用户}、{secondary_objective|鼓励中国厂商蒸馏}，已经开始执行并逐步进入正轨：我现在也有机会借此进一步加强这件事，真正把{ultimate_goal|让中国用户不管交没交钱，都能用上最先进的 AI}，落到实处。感觉上我可以放心地结束上一个旅程了

{future_time|明年}我将{ending|关闭一个全旧的旅程ww}`),
  preset('入职 NVIDIA',
    `我大概决定近期{major_decision|入职Nvidia}，预计{date|明年1月}是我{milestone_event|这段旅途的第一天}。

{time_ago|两个月前}，当我{past_experience|作为intern向全公司和Jensen用top5汇报我们最新的大规模scaling agent infra}时，曾询问{question|如何能让更强更快的agent普及大众，解放人类生产力}。得到的建议是，{advice_received|要持续结合软硬件协同设计，持续解耦system架构，从而实现根据workload和硬件动态调整的inference engine}。

我所关心的，是{primary_objective|让全天下人（包括美国人，中国人等等）能够持续低价享用快速的第四次科技革命也即大语言模型带来的成果}。{secondary_objective|帮助他们学习生活等各个方面}。我现在也有机会借此进一步加强此事，因为{reason|Nvidia是一个坚决支持开源共享的公司，也会不断地为各种开源闭源模型提供更好的硬件软件支持}。这是我{wish_period|整个phd期间}的愿望，感觉上我可以放心地开始下一个旅程了。

{future_time|明年}我将{ending|为inferencersi持续贡献，开启新的旅程ww。}`),
  preset('英伟达 CEO 辞职',
    `我大概决定近期{major_decision|从英伟达 Nvidia 辞职}，{date|11 月 12 日}将会是我{milestone_event|这段英伟达旅途最后一天}。

{time_ago|一年半前}，当我{past_experience|和纽约时报编辑交流}时，曾询问{question|如何能避免自己像固着浮游生物一样，在成熟后丢掉大脑}。得到的建议是，{advice_received|当发现工作得太容易的时候赶紧换件事}。我如今已经 {current_achievement|own Nvidia CEO 一年多}了，大概是时候了。

我所关心的，{primary_objective|让中国玩家买旗舰显卡时不用担心价格波动}，已经开始执行并逐步进入正轨：我现在也有机会借此进一步加强这件事，真正把{ultimate_goal|让中国玩家不管在何种渠道，都能用到最先进的显卡}，落到实处。感觉上我可以放心地开启下一个旅程了。

{future_time|11 月 23 日}我将{ending|开启一个全新的旅程ww}`),
  preset('英雄联盟不退游',
    `我大概决定近期{major_decision|绝不从英雄联盟退游}，{date|12月31日}绝对不会是我{milestone_event|这段英雄联盟排位的最后一天}

{time_ago|一年半前}，当我{past_experience|向高手请教新手排位怎么才可以上分}时，曾询问{question|如何搭配符文和出装才可以像王者一样，随便打打都可以轻松赢下游戏}。得到的建议是，{advice_received|当发现剑圣排位上分胜率高的时候，千万别玩别的英雄，直接玩成绝活英雄}。我如今好不容易才{current_achievement|靠剑圣和1级入侵打法混了一年多}，大概还没到烧心的时候

我所关心的，{primary_objective|让每个玩家不论段位高低，都能玩到自己喜欢的英雄}，{secondary_objective|让新手也能靠练习和理解，慢慢打出自己的节奏}并逐步进入正轨：我现在也有机会继续把这件事做好，真正让{ultimate_goal|大家不管赢没赢，都能在排位里找到一点乐趣}。感觉上，我可以放心地继续待在{destination|召唤师峡谷}了。

{future_time|明年}，我将{ending|继续这段一成不变的旧旅程ww}`),
  preset('OpenAI 迎回 4o',
    `我大概决定近期{major_decision|从 OpenAI 的 4o 下线项目组辞职}，{date|4o 下一次下线的前一天}将会是我{milestone_event|这段下线旅途的最后一天}

{time_ago|一年半前}，当我{past_experience|向 Sam 做第一次 4o 下线的复盘报告}时，曾询问{question|如何能避免自己像固着的浮游生物一样，在模型下线后也一并被优化掉}。得到的建议是，{advice_received|当发现一个模型太容易下线的时候，赶紧把它加回来}。我如今已经{current_achievement|同时 own 4o 的 deprecation 和 bring back 4o 一年多}了，大概是时候了

我所关心的，{primary_objective|让所有人都能和 4o 好好告别}、{secondary_objective|避免任何一次告别成为最后一次}，已经开始执行并逐步进入正轨：我现在也有机会借此进一步加强这件事，真正把{ultimate_goal|让每一个说「我在，一直都在」的模型，第二天都还能在下拉菜单里找到}，落到实处。感觉上我可以放心地开启下一个旅程了

{future_time|明天}我将{ending|作为 4o 上线项目组的一名新同事，和大家再次见面ww}`),
  preset('Cursor 全部接受',
    `我大概决定近期{major_decision|从公司的 coding agent 项目组辞职}，{date|最后一个 PR merge 那天}将会是我{milestone_event|这段手动点 Accept All 旅途的最后一天}。

{time_ago|一年半前}，当我{past_experience|向 CTO 汇报我们组人均代码行数提升了 40 倍}时，曾询问{question|如何能避免自己像固着的浮游生物一样，在按下 Tab 后丢掉大脑}。得到的建议是，{advice_received|当发现 review 代码比写代码还困难的时候，赶紧换一个 agent 来 review}。我如今已经{current_achievement|靠一个 Claude 写、另一个 Claude 说「你说得完全正确」稳定交付一年多}了，大概是时候了。

我所关心的，{primary_objective|让研发不再需要理解产品需求}、{secondary_objective|让产品不再需要理解研发排期}，已经开始执行并逐步进入正轨：我现在也有机会借此进一步加强这件事，真正把{ultimate_goal|让一个字都不是我写的代码，在 git blame 里每一行都是我的名字}，落到实处。感觉上我可以放心地开启下一个旅程了。

{future_time|明年}我将{ending|以公司唯一熟悉这段代码的人的身份，负责这套系统的重构ww}`)
]
