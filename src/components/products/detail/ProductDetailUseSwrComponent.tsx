'use client'

import { ProductResponse } from "../ProductCardComponent";
import { ProductCardDetailComponent } from "./ProductDetailComponent";
import useSWR from 'swr'

// @ts-ignore
const fetcher = (...args: any[]) => fetch(...args).then(res => res.json())

type ProductIdType = {
  proId: number
}

export default function ProductDetailUseSWRComponent({ proId }: ProductIdType) {
  const { data, error, isLoading } = useSWR(`/api/products/${proId}`, fetcher);

  if (error) {
    return (
          <p className="text-sm">Failed to load product details.</p>
    );
  }

  if (isLoading) {
    return (
          <p className="text-sm">Loading product details...</p>
    );
  }

  return (
    <ProductCardDetailComponent
      images={data.images}
      title={data.title}
      description={data.description}
      price={data.price}
    />
  );
}
