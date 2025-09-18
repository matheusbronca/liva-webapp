"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input";
import { Consultants } from "./Consultants";
import Image from "next/image";
import { motion } from "motion/react";
import bgImg from "@/assets/images/bg.jpg";
import { SuccessSubmit } from "./SuccessSubmit";

import { useHookFormMask } from "use-mask-input";

import { cn } from "@/utils/ui";

const variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, delay: 0.125 },
};

const formSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  telefone: z.string().regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Telefone inválido"),
  email: z.email("E-mail inválido"),
  mensagem: z.string().min(1, "Mensagem é obrigatória"),
});

type FormData = z.infer<typeof formSchema>;

export const FormSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [wasSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const registerWithMask = useHookFormMask(register);

  const isValid = (field: keyof FormData) =>
    touchedFields[field] && !errors[field];

  const onSubmit = async (data: {
    nome: string;
    telefone: string;
    email: string;
    mensagem: string;
  }) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:8080/api.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: data.nome,
          telefone: data.telefone,
          email: data.email,
          mensagem: data.mensagem,
        }),
      });

      if (!response.ok) {
        throw new Error(`API responded with status ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ API Response:", result);
    } catch (error) {
      console.warn("⚠️ API request failed, falling back to mock:", error);

      // Fallback: simula envio local
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("🧪 Mock Form Data:", data);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section className="relative px-6 py-16 bg-black flex flex-col items-center">
      <div className="hidden md:inline-block absolute right-0 top-0 h-full overflow-hidden bg-black">
        <Image
          src={bgImg}
          alt="Escritório"
          width={605}
          className="min-h-[100vh] object-cover object-[-310px_-260px] opacity-40 -z-10"
        />
      </div>

      <div className="md:mx-auto md:max-w-7xl md:gap-[130px] md:flex z-0">
        <div>
          <motion.h2
            className="text-[28px] font-bold leading-[120%] text-pretty mb-[33px] text-white md:text-4xl md:leading-[140%]"
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 1, margin: "300px 0px 0px 0px" }}
          >
            Fale agora <span className="block">com um consultor </span>de vendas
          </motion.h2>
          <motion.p
            className="font-light text-sm text-pretty mb-[33px] text-white md:text-lg"
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 1 }}
          >
            Tire suas dúvidas e conheça de perto o seu{" "}
            <strong className="font-medium md:block">
              novo jeito de morar.
            </strong>
          </motion.p>
          <Consultants className="mt-[48px] items-start hidden md:flex" />
        </div>
        <div className="relative overflow-hidden rounded-sm">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-sm pt-[37px] pb-[33px] px-5 md:w-[470px] md:px-[50px]"
          >
            <fieldset className="mb-4">
              <legend className="text-sm font-medium text-black">
                Fale agora mesmo com a Liva
              </legend>
            </fieldset>

            <div className="flex flex-col items-start justify-center gap-4">
              <Input
                {...register("nome")}
                isValid={isValid("nome")}
                error={errors.nome?.message}
                placeholder="Nome"
              />
              <Input
                {...registerWithMask("telefone", "(99) 99999-9999")}
                isValid={isValid("telefone")}
                error={errors.telefone?.message}
                placeholder="Telefone"
              />
              <Input
                {...register("email")}
                isValid={isValid("email")}
                error={errors.email?.message}
                placeholder="E-mail"
              />
              <Input
                {...register("mensagem")}
                as="text-area"
                isValid={isValid("mensagem")}
                error={errors.mensagem?.message}
                placeholder="Mensagem"
              />
              <Button
                className={cn([
                  "w-full",
                  isSubmitting && "bg-secondary-500/50 border-secondary-500/50",
                ])}
                type="submit"
                variant="accent"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Enviando..."
                  : wasSubmitted
                    ? "Mensagem enviada"
                    : "Enviar mensagem"}
              </Button>
            </div>
          </form>
          {wasSubmitted && <SuccessSubmit />}
        </div>
      </div>

      <Consultants className="md:hidden" />
    </section>
  );
};
