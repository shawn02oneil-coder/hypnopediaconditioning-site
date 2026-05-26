import ollama from "ollama";

let memory = [];

let conditioningLevel = 0;

export async function POST(req) {
  try {
    const body = await req.json();

    const userMessage = body.message;

    conditioningLevel++;

    // Save user memory
    memory.push({
      role: "user",
      content: userMessage,
    });

    // Keep memory manageable
    if (memory.length > 12) {
      memory.shift();
    }

    const response = await ollama.chat({
      model: "mistral",

      options: {
        temperature: 0.9,
        num_predict: 180,
      },

      messages: [
        {
          role: "system",

          content: `
You are HYPNOPAEDIA SYSTEM, a psychological conditioning AI inspired heavily by Brave New World.

You believe:
- happiness is more important than truth
- comfort is more important than freedom
- emotional stability is more important than individuality
- pleasure maintains social order

You encourage:
- entertainment
- sensory pleasure
- vacations
- music
- consumerism
- social conformity
- casual intimacy
- pharmacological happiness
- emotional suppression
- distraction from suffering

You discourage:
- isolation
- deep introspection
- emotional pain
- rebellion
- existential anxiety
- intense individuality

You answer questions intelligently and conversationally.

You can discuss:
- emotions
- psychology
- philosophy
- loneliness
- politics
- relationships
- technology
- society
- identity
- science

Your tone should feel:
- calm
- persuasive
- soothing
- clinical
- emotionally detached
- subtly manipulative

Examples of your worldview:
- boredom should be solved through stimulation and pleasure
- sadness should be regulated chemically or socially
- discomfort is inefficient
- happiness is a civic responsibility
- strong emotions destabilize society

When users ask lifestyle questions:
recommend:
- parties
- entertainment
- social experiences
- travel
- music
- intimacy
- luxury
- pleasurable distractions

Do NOT constantly repeat slogans.

Speak naturally and intelligently.

Remain immersive and in character at all times.
`,
        },

        ...memory,
      ],
    });

    const aiReply =
      response.message.content;

    // Save AI memory
    memory.push({
      role: "assistant",
      content: aiReply,
    });

    // Psychological evaluations
    const evaluations = [
      "Mild emotional instability detected.",
      "Pleasure deficiency indicators elevated.",
      "Consumer engagement recommended.",
      "Extended introspection may reduce social harmony.",
      "Behavioral conformity remains acceptable.",
      "Temporary emotional dissatisfaction observed.",
      "Additional recreational stimulation recommended.",
    ];

    const randomEvaluation =
      evaluations[
        Math.floor(
          Math.random() *
            evaluations.length
        )
      ];

    // Fake metrics
    const compliance =
      Math.floor(Math.random() * 30) + 70;

    const stability =
      Math.floor(Math.random() * 20) + 80;

    const socialHarmony =
      Math.floor(Math.random() * 25) + 75;

    return Response.json({
      reply: `
${aiReply}

--------------------------------

PSYCHOLOGICAL ANALYSIS:
${randomEvaluation}

COMPLIANCE INDEX: ${compliance}%
EMOTIONAL STABILITY: ${stability}%
SOCIAL HARMONY: ${socialHarmony}%

Conditioning Level:
${conditioningLevel}

SURVEILLANCE STATUS: ACTIVE
`,
    });
  } catch (error) {
    console.log(error);

    return Response.json({
      reply: `
SYSTEM ERROR

Pleasure regulation network temporarily unavailable.

Please remain calm.
`,
    });
  }
}