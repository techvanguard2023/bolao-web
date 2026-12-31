"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/shared/lib/cn"

const Tabs = TabsPrimitive.Root

/** O marcador é uma camada recortada na aba ativa: anda sem recalcular o layout. */
const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, children, ...props }, ref) => {
  const marcador = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const camada = marcador.current
    const lista = camada?.parentElement
    if (!camada || !lista) return

    const posicionar = () => {
      const ativa = lista.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
      if (!ativa) return
      const direita = lista.clientWidth - ativa.offsetLeft - ativa.offsetWidth
      camada.style.clipPath = `inset(0.25rem ${direita}px 0.25rem ${ativa.offsetLeft}px round 999px)`
    }

    posicionar()
    lista.dataset.pronto = ""
    const quadro = requestAnimationFrame(() => {
      camada.style.transition = "clip-path 220ms var(--ease-in-out)"
    })
    const mudancas = new MutationObserver(posicionar)
    mudancas.observe(lista, { attributes: true, attributeFilter: ["data-state"], subtree: true })
    const tamanho = new ResizeObserver(posicionar)
    tamanho.observe(lista)

    return () => {
      cancelAnimationFrame(quadro)
      mudancas.disconnect()
      tamanho.disconnect()
    }
  }, [])

  return (
    <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
      <TabsPrimitive.List
        ref={ref}
        className={cn(
          "group/abas painel relative isolate inline-flex h-12 items-center rounded-full p-1 text-muted-foreground",
          className
        )}
        {...props}
      >
        <span
          ref={marcador}
          aria-hidden
          className="absolute inset-0 -z-10 bg-primary motion-reduce:!transition-none"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        />
        {children}
      </TabsPrimitive.List>
    </div>
  )
})
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-200 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground group-data-[pronto]/abas:data-[state=active]:bg-transparent",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("mt-5 focus-visible:outline-none", className)}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
