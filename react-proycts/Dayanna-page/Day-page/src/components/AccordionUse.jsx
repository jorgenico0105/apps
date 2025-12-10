import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./AccordionConfi"
import { motion } from "framer-motion"

const AccordionUse = () => {
  return (
    
    <motion.div 
    initial={{ scale: 0 }}
    whileInView ={{ scale: 1 }}
    transition={{
      type: "spring",
      stiffness: 60 ,
      damping: 25 
    }}
    whileHover={{scale:1.05}}
    className="card-wrapper ">
      <div className="flex-1">  
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>¿Qué es la psicología clínica?
            </AccordionTrigger>
            <AccordionContent>
            La psicología clínica se dedica a evaluar, diagnosticar y tratar problemas emocionales, mentales y conductuales con el objetivo de mejorar el bienestar psicológico de las personas.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>¿Cuándo debo buscar ayuda de un psicólogo?
            </AccordionTrigger>
            <AccordionContent>
            Deberías acudir a un psicólogo si experimentas ansiedad, depresión, dificultades en tus relaciones, estrés, problemas para manejar tus emociones o cualquier situación que afecte tu bienestar diario.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>¿Qué problemas trata un psicólogo clínico?
            </AccordionTrigger>
            <AccordionContent>
            Un psicólogo clínico trata trastornos como la ansiedad, depresión, estrés, fobias, problemas de pareja o familiares, duelo, adicciones, entre otros problemas emocionales y de conducta.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="flex-1">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>¿Cuántas sesiones necesito para mejorar?
            </AccordionTrigger>
            <AccordionContent>
            El número de sesiones depende del problema y tu evolución. Algunas personas pueden sentir mejoras en pocas sesiones, mientras que otras requieren un proceso más largo.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>¿Cómo sé si la terapia está funcionando?
            </AccordionTrigger>
            <AccordionContent>
            Notarás mejoras en tu estado de ánimo, en tus relaciones y de la manera en que enfrentas los problemas. Tu terapeuta también te ayudará a revisar tu progreso.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>¿Cuál es la diferencia entre un psicólogo y un psiquiatra?
            </AccordionTrigger>
            <AccordionContent>
            Un psicólogo se especializa en terapia y en el tratamiento de problemas emocionales mediante técnicas psicológicas. Un psiquiatra, al ser médico, puede recetar medicamentos para tratar trastornos mentales.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </motion.div>

  )
}

export default AccordionUse