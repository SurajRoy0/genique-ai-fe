import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import LandingSectionWrapper from '../common/LandingSectionWrapper';

const faqsList = [
    { question: "How does Genique AI work?", answer: "Genique AI uses advanced machine learning algorithms to analyze and understand your photos. It then generates new images based on your features and the scenarios you choose, creating realistic and personalized results." },
    { question: "Is my data safe with Genique AI?", answer: "Yes, we take data privacy very seriously. All uploaded photos and generated images are encrypted and stored securely. We never share your personal data or images with third parties without your explicit consent." },
    { question: "How many photos do I need to upload for best results?", answer: "For optimal results, we recommend uploading at least 10-20 diverse photos of yourself. This helps our AI model better understand your features and expressions, leading to more accurate and realistic generated images." },
    { question: "Can I use Genique AI for commercial purposes?", answer: "Yes, our Pro and Enterprise plans include commercial usage rights for the images you generate. However, please note that you should always respect copyright and privacy laws when using AI-generated images." },
    { question: "How often do you update the AI model?", answer: "We continuously work on improving our AI model. Major updates are typically released quarterly, with minor improvements and optimizations happening more frequently. All users benefit from these updates automatically." },
    { question: "What are the differences between the free and paid plans?", answer: "The free plan allows you to generate up to 5 images per day. The Pro plan includes unlimited image generation, higher resolution output, and access to additional features. The Enterprise plan is tailored for businesses and offers custom integrations and dedicated support." },
]

const Question = ({ question, answer }: { question: string, answer: string }) => {
    return (
        <AccordionItem value={question}>
            <AccordionTrigger className="text-left">{question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{answer}</AccordionContent>
        </AccordionItem>
    );
};

const FaqSection = () => {
    return (
        <LandingSectionWrapper
            btnText="FAQ"
            title="Frequently Asked Questions"
            subtitle="Here are some of the most frequently asked questions about our product."
            id={"faqs"}
        >
            <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
                {
                    faqsList.map((faq) => {
                        return <Question key={faq.question} {...faq} />;
                    })
                }
            </Accordion>
        </LandingSectionWrapper>

    )
}

export default FaqSection