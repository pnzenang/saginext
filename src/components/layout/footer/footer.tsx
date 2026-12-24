import Link from 'next/link'

import HoverText from '@/components/layout/footer/hover-text'

const Footer = () => {
  return (
    <footer className='relative overflow-hidden'>
      <div className='text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-6 pt-8 text-sm'>
        <span>© {new Date().getFullYear()} Active Solidarity Ltd.</span>
        <Link href='/privacy' className='hover:text-primary underline underline-offset-4'>
          Privacy Policy
        </Link>
      </div>
      <div className='mt-10 pb-10 sm:px-16 md:-mb-22 lg:px-24'>
        <HoverText text='SAGI' />
      </div>
    </footer>
  )
}

export default Footer
