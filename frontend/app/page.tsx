import { Button } from "@/components/ui/button"
import { Card } from "./_components/card"

const cardList = [{
  label: "Products",
  link: "/products"
},{
  label: "Customers",
  link: "/customers"
}, {
  label: "Orders",
  link: "/orders"
},]

export default function Page() {
  return (
    <div>
      {cardList.map((card) => (
        <Card key={card.label} label={card.label} link={card.link} />
      ))}
    </div>
  )
}
