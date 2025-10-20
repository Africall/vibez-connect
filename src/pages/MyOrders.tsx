import { Link } from "react-router-dom";
import { ArrowLeft, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const MyOrders = () => {
  const orders = [
    {
      id: "MTL-20251020-0234",
      date: "Yesterday, 10:38 AM",
      vendor: "Traditional Stews",
      items: ["Githeri & Yellow Beans", "Passion Juice"],
      total: 420,
      status: "delivered",
    },
    {
      id: "MTL-20251019-0156",
      date: "2 days ago, 2:15 PM",
      vendor: "Quick Bites Shop",
      items: ["Beef Samosas (6pcs)", "Smokie (2pcs)"],
      total: 280,
      status: "delivered",
    },
    {
      id: "MTL-20251018-0089",
      date: "3 days ago, 9:22 AM",
      vendor: "Fresh Juice Bar",
      items: ["Avocado Smoothie", "Mango Juice"],
      total: 250,
      status: "delivered",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/account">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Orders</h1>
        </div>

        <Tabs defaultValue="all" className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">Order #{order.id}</h3>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    ✅ Delivered
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="font-semibold">{order.vendor}</p>
                  {order.items.map((item, index) => (
                    <p key={index} className="text-sm text-muted-foreground">• {item}</p>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="font-bold text-lg">KSh {order.total}</div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Order Again</Button>
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="ghost" size="sm">Details</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="active" className="mt-6">
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No Active Orders</h3>
              <p className="text-muted-foreground mb-4">Start shopping to see your orders here</p>
              <Link to="/home">
                <Button>Browse Categories</Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">Order #{order.id}</h3>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    ✅ Delivered
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="font-semibold">{order.vendor}</p>
                  {order.items.map((item, index) => (
                    <p key={index} className="text-sm text-muted-foreground">• {item}</p>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="font-bold text-lg">KSh {order.total}</div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Order Again</Button>
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="ghost" size="sm">Details</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MyOrders;
