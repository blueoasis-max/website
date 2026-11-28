price component

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
pricing-7.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";

import { Badge } from "@/components/ui/pricing-7-utils/badge";
import { Button } from "@/components/ui/pricing-7-utils/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/pricing-7-utils/toggle-group";
import { FancyButton } from "@/components/ui/pricing-7-utils/fancy-button";
import { ArrowUpRightIcon, CheckIcon } from "lucide-react";

const animVariant: Variants = {
  initial: { opacity: 0, y: 14, filter: "blur(2px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", damping: 22, stiffness: 320 },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(2px)",
    transition: { duration: 0.15 },
  },
};

type PricingTier = {
  value: string;
  label: string;
  price: number;
  description: string;
  features: string[];
};

const tiers: PricingTier[] = [
  {
    value: "starter",
    label: "Starter",
    price: 29,
    description:
      "For solo founders validating ideas and building initial traction.",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Email support",
      "5 GB storage",
      "Community access",
    ],
  },
  {
    value: "growth",
    label: "Growth",
    price: 79,
    description: "For small teams scaling their product with advanced tooling.",
    features: [
      "Unlimited projects",
      "Advanced analytics & funnels",
      "Priority support (8h SLA)",
      "50 GB storage",
      "Custom integrations",
      "Team collaboration",
      "API access",
    ],
  },
  {
    value: "scale",
    label: "Scale",
    price: 199,
    description:
      "For established teams needing enterprise-grade infrastructure.",
    features: [
      "Everything in Growth",
      "Dedicated account manager",
      "500 GB storage",
      "SSO & SAML",
      "Audit logs",
      "Custom SLA",
      "Unlimited API calls",
      "On-premise deployment",
    ],
  },
];

export function Pricing() {
  const [selected, setSelected] = useState("growth");

  const currentTier = tiers.find((t) => t.value === selected) ?? tiers[1];

  return (
    <section aria-label="Pricing" className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="secondary" className="w-fit">
            Pricing
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Select your growth stage
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Pick a plan that matches where you are today. Upgrade seamlessly as
            your product and team evolve.
          </p>
        </div>

        <div className="flex justify-center">
          <ToggleGroup
            value={[selected]}
            onValueChange={(val) => {
              if (val[0]) setSelected(val[0]);
            }}
            spacing={1}
            className="h-auto rounded-full bg-muted p-1"
          >
            {tiers.map((tier) => (
              <ToggleGroupItem
                key={tier.value}
                value={tier.value}
                className="min-w-28 rounded-full border-0 px-6 py-2 text-muted-foreground data-pressed:bg-card data-pressed:text-foreground"
              >
                {tier.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTier.value}
              variants={animVariant}
              initial="initial"
              animate="animate"
              exit="exit"
              className="rounded-4xl bg-muted p-1"
            >
              <div className="grid grid-cols-1 items-start gap-6 rounded-3xl bg-card p-8 shadow-elevated-lg md:grid-cols-[1.25fr_auto_1fr]">
                <div className="flex flex-col gap-6 md:order-3">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-medium text-foreground">
                      {currentTier.label} plan
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {currentTier.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-6xl font-semibold tracking-tight text-foreground tabular-nums">
                        ${currentTier.price}
                      </span>
                      <span className="text-lg text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      billed monthly
                    </p>
                  </div>

                  <FancyButton size="lg" className="w-full">
                    Start free trial
                    <ArrowUpRightIcon />
                  </FancyButton>
                </div>

                <div className="hidden w-px self-stretch bg-border/50 md:order-2 md:block" />

                <div className="flex flex-col gap-4 md:order-1">
                  <ul className="flex flex-col gap-3">
                    {currentTier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary">
                          <CheckIcon className="size-3 text-primary-foreground" />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-base text-muted-foreground">
            Not sure which plan is right? We&apos;re happy to help.
          </p>
          <Button variant="link" className="gap-1 p-0 text-primary">
            Talk to our team
            <ArrowUpRightIcon className="size-3.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
export default Pricing;


demo.tsx
import Pricing from "@/components/ui/pricing-7";

export default function PricingDemo() {
  return <Pricing />;
}

```

Copy-paste these files for dependencies:
```tsx
shadcn/badge
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

```
```tsx
shadcn/button
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }

```
```tsx
shadcn/toggle-group
"use client"

import * as React from "react"
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({
  size: "default",
  variant: "default",
})

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> &
    VariantProps<typeof toggleVariants>
>(({ className, variant, size, children, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn("flex items-center justify-center gap-1", className)}
    {...props}
  >
    <ToggleGroupContext.Provider value={{ variant, size }}>
      {children}
    </ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
))

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName

const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> &
    VariantProps<typeof toggleVariants>
>(({ className, children, variant, size, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
})

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName

export { ToggleGroup, ToggleGroupItem }

```
```tsx
shadcn/toggle
"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-3",
        sm: "h-9 px-2.5",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> &
    VariantProps<typeof toggleVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(toggleVariants({ variant, size, className }))}
    {...props}
  />
))

Toggle.displayName = TogglePrimitive.Root.displayName

export { Toggle, toggleVariants }

```

Install NPM dependencies:
```bash
motion, lucide-react, class-variance-authority, @radix-ui/react-slot, @radix-ui/react-toggle-group, @radix-ui/react-toggle
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them
