'use client'
import { TextEffect } from '@/components/ui/text-effect'
import TextType from '@/components/blocks/TextAnimations/TextType/TextType'
import Link from 'next/link'

export function Header() {

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <Link href="/" className="font-medium text-black dark:text-white text-lg">
          Ethan Strain
        </Link>
        <p className='text-zinc-600 dark:text-zinc-500'>
          <TextType 
            text={["Full Stack Developer🖥️", "ML Engineer🤖", "Designer🖼️", "Musician🎸"]}
            typingSpeed={60}
            pauseDuration={1000}
            showCursor={true}
            loop={true}
            cursorCharacter="|"
            variableSpeed={false}
            reverseMode={false}
            deletingSpeed={30}
            startOnVisible={true}
            className="text-zinc-600 dark:text-zinc-400"
            textColors={['#A8DADC', '#B39CD0', '#FFC1CC', "#b9b9b9"]}
            onSentenceComplete={() => {}} 
            />
          </p>
      </div>
    </header>
  )
}
