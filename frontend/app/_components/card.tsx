import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Card(props: {
  label: string;
  link: string;
}) {
  return (
    <Link href={props.link} className='p-4'>
      {props.label}
      <ArrowRight size={16}/>
    </Link>
  )
}