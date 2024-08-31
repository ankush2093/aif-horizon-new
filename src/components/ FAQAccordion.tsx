
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import Image from "next/image"
// // Placeholder for your data import
// import { faqData } from "@/data/faqData"

// export function FAQAccordion() {
//   return (
   
//     <div>
//     <Accordion
//       type="single"
//       collapsible
//       className="w-1/2"
//     >
//       {faqData.map((item) => (
//         <AccordionItem key={item.id} value={item.id}>
//           <AccordionTrigger>{item.question}</AccordionTrigger>
//           <AccordionContent>{item.answer}</AccordionContent>
//         </AccordionItem>
        
//       ))}
//      <img className="flex-col" src="https://www.techmentorship.ninja/static/media/faqsec.a323a947de68228ff9ad.gif" />
//     </Accordion>

//     </div>
//   )
// }


  
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
// Placeholder for your data import
import { faqData } from "@/data/faqData"

export function FAQAccordion() {
  return (
    // <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8 m-24 ">
    <div style={{ backgroundColor: "rgba(187, 211, 255, 0.5)" }} className="flex flex-col md:flex-row items-center justify-center md:space-x-8 m-4 md:m-24 mt-24 rounded-3xl p-4">
       
      <Accordion
        type="single"
        collapsible
        className="w-full md:w-1/2"
      >
        {faqData.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger className="text-black font-bold">{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      
      {/* Image Section */}
      <div className="hidden md:block md:w-1/2">
        <img
          src="https://www.techmentorship.ninja/static/media/faqsec.a323a947de68228ff9ad.gif"
          alt="FAQ Section Image"
          width={500}
          height={500}
          className="object-contain"
        />
      </div>
    </div>
  )
}
