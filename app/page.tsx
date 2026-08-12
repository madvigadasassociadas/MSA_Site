import Hero from "@/components/home/Hero";
import Situacoes from "@/components/home/Situacoes";
import QuemE from "@/components/home/QuemE";
import Depoimentos from "@/components/home/Depoimentos";
import Contato from "@/components/home/Contato";
import BotaoFlutuante from "@/components/ui/BotaoFlutuante";

export default function Home() {
  return (
    <>
      <Hero />
      <Situacoes />
      <QuemE />
      <Depoimentos />
      <Contato />
      <BotaoFlutuante />
    </>
  );
}
