import { Button, buttonVariants } from '@/components/ui/button';
import { Show, SignInButton, UserButton } from '@clerk/nextjs';
import { BookOpenIcon, CreditCardIcon, GraduationCap, LogInIcon, Zap } from 'lucide-react';
import Link from 'next/link';
import React, { Suspense } from 'react';

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center py-4 px-6 bg-background border-b'>
      <Link href={"/"} className='text-xl font-extrabold text-primary flex items-center gap-2'>
        MasterClass <GraduationCap className='size-6'/>
      </Link>
      <div className='flex items-center space-x-1 sm:space-x-4'>
        <Link 
        href={"/courses"}
        className='flex items-center gap-1 px-3 py-2 rounded-md text-muted-foreground hover:text-primary hover:bg-secondary transition-colors'
        >
        <BookOpenIcon className='size-4'/>
        <span className='hidden sm:inline'>Courses</span>
        </Link>

        <Link 
        href={"/pro"}
        className='flex items-center gap-1 px-3 py-2 rounded-md text-muted-foreground hover:text-primary hover:bg-secondary transition-colors'
        >
        <Zap className='size-4'/>
        <span className='hidden sm:inline'>Pro</span>
        </Link>

        <Suspense fallback={null}>
          <Show when="signed-in">
            <Link
              href="/billing"
              className={buttonVariants({ variant: "outline", size: "sm", className: "flex items-center gap-2" })}
            >
              <CreditCardIcon className='size-4'/>
              <span className='hidden sm:inline'>Mon abonnement</span>
            </Link>
          </Show>

          {/* Cela ne s’affichera que si l’utilisateur est connecté. */}
          <UserButton />

          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <LogInIcon className='size-4'/>
                <span className='hidden sm:inline'>Connexion</span>
              </Button>
            </SignInButton>
          </Show>
        </Suspense>
      </div>
    </nav>
  );
};
export default Navbar;
