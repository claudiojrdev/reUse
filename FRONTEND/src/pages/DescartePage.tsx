import Background from "@/components/Background";

export default function DescartePage() {
  const categorias = [
    {
      nome: "Papel e Papelão",
      tituloClasse: "text-sky-600",
      lixeiraClasse: "/public/descarte/azul.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Jornais, revistas, folhas de escritório, caixas de papelão, embalagens longa-vida (limpas), envelopes e rascunhos.</p>
          <p><strong>Como descartar:</strong> Devem estar limpos e secos. Dobre ou amasse para reduzir o volume.</p>
        </>
      ),
    },
    {
      nome: "Plástico",
      tituloClasse: "text-red-500",
      lixeiraClasse: "/public/descarte/vermelho.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Garrafas PET, embalagens de produtos de limpeza, sacolas plásticas, potes e tubos.</p>
          <p><strong>Como descartar:</strong> Devem estar limpos e secos para evitar contaminação.</p>
        </>
      ),
    },
    {
      nome: "Metal",
      tituloClasse: "text-yellow-500",
      lixeiraClasse: "/public/descarte/amarelo.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Latas de bebidas e alimentos, tampas metálicas, ferragens e arames.</p>
          <p><strong>Como descartar:</strong> Devem estar limpos e secos. Amasse latas para reduzir volume.</p>
        </>
      ),
    },
    {
      nome: "Vidro",
      tituloClasse: "text-green-600",
      lixeiraClasse: "/public/descarte/verde.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Garrafas, frascos, potes e copos.</p>
          <p><strong>Como descartar:</strong> Devem estar limpos. Vidros quebrados devem ser embalados para evitar acidentes.</p>
        </>
      ),
    },
    {
      nome: "Não Reciclável / Rejeitos",
      tituloClasse: "text-neutral-800",
      lixeiraClasse: "/public/descarte/preto.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Papel higiênico, absorventes, fraldas, papéis sujos, bitucas, etiquetas e restos de varrição.</p>
          <p><strong>Como descartar:</strong> Sempre em sacos bem fechados destinados ao lixo comum.</p>
        </>
      ),
    },
    {
      nome: "Resíduos de Saúde",
      tituloClasse: "text-neutral-500",
      lixeiraClasse: "/public/descarte/branco.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Agulhas, seringas, gazes, luvas e materiais contaminados.</p>
          <p><strong>Como descartar:</strong> Coleta especializada. Nunca misturar ao lixo comum.</p>
        </>
      ),
    },
    {
      nome: "Resíduos Perigosos",
      tituloClasse: "text-orange-500",
      lixeiraClasse: "/public/descarte/laranja.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Pilhas, baterias, óleo lubrificante, produtos químicos.</p>
          <p><strong>Como descartar:</strong> Levar a pontos de coleta ou logística reversa.</p>
        </>
      ),
    },
    {
      nome: "Orgânico",
      tituloClasse: "text-amber-800",
      lixeiraClasse: "/public/descarte/marrom.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Restos de comida, cascas de frutas, legumes, borra de café, folhas e podas.</p>
          <p><strong>Como descartar:</strong> Preferencialmente compostagem. Caso não seja possível, lixo comum.</p>
        </>
      ),
    },
    {
      nome: "Radioativos",
      tituloClasse: "text-purple-500",
      lixeiraClasse: "/public/descarte/roxo.png",
      texto: (
        <>
          <p><strong>O que descartar:</strong> Resíduos médicos e industriais com radioatividade.</p>
          <p><strong>Como descartar:</strong> Somente via tratamento especializado autorizado pela CNEN.</p>
        </>
      ),
    },
  ];

  return (
    <>

      { }
      <div className="pt-24 min-h-screen bg-linear-to-b from-white via-white to-emerald-900 relative z-10">
        <Background/>

        <main className="relative z-10 mx-auto max-w-6xl px-6 py-10">
          
          <h1 className="mb-6 text-center text-3xl font-bold text-emerald-800">
            Descarte Adequado de Resíduos
          </h1>

          <p className="mx-auto mb-10 max-w-3xl text-center text-sm text-slate-700">
            Separe corretamente os resíduos para facilitar a reciclagem, preservar o meio ambiente e garantir a segurança de todos.
          </p>

          { }
          <section className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 mb-24">
            {categorias.map((cat) => (
              <article
                key={cat.nome}
                className="flex flex-col rounded-xl bg-white/90 p-5 shadow-md"
              >
                <div className="mx-auto mb-4">
                  <img src={cat.lixeiraClasse} alt={cat.nome} className="w-20" />
                </div>

                <h2 className={`mb-2 text-lg font-semibold ${cat.tituloClasse}`}>
                  {cat.nome}
                </h2>

                <div className="space-y-1 text-sm leading-relaxed text-slate-800">
                  {cat.texto}
                </div>
              </article>
            ))}
          </section>

          { }
          <section className="mt-24 rounded-xl bg-white p-8 shadow-md">
            <h2 className="text-2xl font-bold text-emerald-800 mb-4">
              💡 Dicas Essenciais para o Descarte
            </h2>

            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              <li><strong>Lave e seque:</strong> Evite mau cheiro e contaminação dos recicláveis.</li>
              <li><strong>Reduza volume:</strong> Amasse PETs, latas e dobre caixas.</li>
              <li><strong>Pontos especiais:</strong> Pilhas, baterias, medicamentos, eletrônicos e óleo de cozinha devem ir para ecopontos.</li>
            </ul>
          </section>

        </main>
      </div>
    </>
  );
}
