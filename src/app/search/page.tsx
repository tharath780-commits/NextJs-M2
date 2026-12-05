'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SearchPage() {

    // useRouter
    const pathName = usePathname();
    const router = useRouter();

    // searchParams
    const searchParams = useSearchParams();

  return (
    <div>

        <button className="border-3 p-4 bg-blue-1000 rounded">
            Path name: {pathName} 
        </button>
        <button className=" border-2 bg-red-600 p-4 rounded" onClick={() => router.push('/')}>
            Home page
        </button>
        
        <button className="border-2 bg-blue-700 p-4" onClick={() =>router.push('/about')}>
            About page
        </button>

        <button>
            Search Params: {searchParams.get('category')}
        </button>
    </div>
  )
}
