export default async function handler(req, res) {
  try {
    const { word } = req.body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-5.3",
        messages: [
          {
            role: "user",
            content: `请围绕日语单词「${word}」生成一个“词汇世界”，要求如下：

【读音】
给出假名读音

【相关词（必须10个）】
- 使用日语
- 与该词语义相关（场景/动作/对象/情绪）
- 避免重复或过于基础的词

【例句】
- 自然、像真实日本人说的话
- 尽量贴近日常生活

【场景】
- 描述一个具体情境（时间 + 地点 + 氛围）
- 要有画面感

【小剧情】
- 用简单日语写2~3句
- 像一个瞬间片段（不要解释）

整体风格：
- 自然、轻微叙事感
- 避免教科书风格
- 让学习者产生代入感

请用清晰结构输出。`
          }
        ]
      })
    });

    const data = await response.json();

    res.status(200).json({
      result: data.choices[0].message.content
    });

  } catch (error) {
    res.status(500).json({
      result: "出错了，请检查API或稍后再试"
    });
  }
}
