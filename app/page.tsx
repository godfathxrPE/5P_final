// Корень редиректит на кейс по умолчанию.
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/cases/kvoit');
}
