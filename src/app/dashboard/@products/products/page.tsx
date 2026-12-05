import ProductCardListComponent from "@/components/products/ProductCardListComponent";

export default function DashboardProductsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Products</h2>
        <p className="text-muted-foreground text-sm">
          This is the products page. You can manage your products here.
        </p>
      </div>
      <ProductCardListComponent />
    </div>
  );
}
