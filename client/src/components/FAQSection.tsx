import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O download de vídeos é gratuito?",
    answer:
      "Sim! Nosso serviço é 100% gratuito. Você pode baixar quantos vídeos quiser sem nenhum custo.",
  },
  {
    question: "Preciso criar uma conta para usar?",
    answer:
      "Não, não é necessário criar conta ou fazer login. Basta colar a URL e baixar o vídeo.",
  },
  {
    question: "Em qual qualidade posso baixar os vídeos?",
    answer:
      "A qualidade depende da plataforma. Para YouTube, oferecemos até 4K. Para Instagram e TikTok, disponibilizamos a melhor qualidade disponível (HD).",
  },
  {
    question: "É seguro usar este site?",
    answer:
      "Sim, nosso serviço é completamente seguro. Não armazenamos seus dados e não instalamos nada no seu dispositivo.",
  },
  {
    question: "Posso baixar vídeos no celular?",
    answer:
      "Sim! Nosso site é totalmente responsivo e funciona perfeitamente em smartphones e tablets.",
  },
  {
    question: "Por que meu download não está funcionando?",
    answer:
      "Verifique se a URL está correta e se o vídeo é público. Vídeos privados ou restritos não podem ser baixados.",
  },
];

export function FAQSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl" data-testid="text-faq-title">
            Perguntas Frequentes
          </h2>
          <p className="text-muted-foreground">
            Tire suas dúvidas sobre nosso serviço
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                data-testid={`accordion-faq-${index}`}
              >
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
