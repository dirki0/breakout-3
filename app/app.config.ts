export default defineAppConfig({
  ui: {
    colors: {
      primary: 'lime',
      warning: 'purple',
      neutral: 'zinc'
    },
    modal: {
      variants: {
        transition: {
          true: {
            overlay: 'data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]',
            content: 'data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]'
          }
        }
      }
    },
    button: {
      slots: {
        base: 'rounded-full'
      },
      defaultVariants: {
        color: 'neutral',
        variant: 'outline',
        size: 'sm'
      },
      variants: {
        size: {
          xs: {
            base: 'px-3'
          },
          sm: {
            base: 'px-4'
          },
          md: {
            base: 'px-4'
          },
          lg: {
            base: 'px-5'
          },
          xl: {
            base: 'group text-lg lg:text-3xl overflow-hidden px-6 duration-0 rounded-full',
            // Hidden arrow, shown on hover
            trailingIcon: ''
            // trailingIcon: 'translate-x-0 group-active:-translate-x-2 group-active:duration-300 transition-all '
            // trailingIcon: '-translate-x-8 group-hover:translate-x-0 duration-300 transition-all size-0 group-hover:size-5 opacity-0 group-hover:opacity-100',
          }
        }
      },
      compoundVariants: [{
        color: 'primary' as const,
        variant: 'solid' as const
        // class: 'hover:bg-primary active:bg-primary shadow-[0_0_20px_var(--btn-glow)] hover:shadow-[0_0_30px_var(--btn-glow-hover)] hover:-translate-y-px active:translate-y-0 [--btn-glow:color-mix(in_oklch,var(--ui-primary)_25%,transparent)] [--btn-glow-hover:color-mix(in_oklch,var(--ui-primary)_35%,transparent)]'
      },
      {
        // color: 'primary' as const,
        variant: 'outline' as const,
        class: 'custom-xl-button bg-transparent ring-0 border-[1.5px] hover:border-transparent hover:bg-inverted hover:text-inverted active:bg-primary active:text-inverted active:ring-primary font-[500]'
      }]
    }
  }
})
