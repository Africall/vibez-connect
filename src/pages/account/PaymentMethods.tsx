import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Plus, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const PaymentMethods = () => {
  const paymentMethods = [
    {
      id: 1,
      type: "M-Pesa",
      icon: Smartphone,
      number: "**** **** 5678",
      isDefault: true,
    },
    {
      id: 2,
      type: "Credit Card",
      icon: CreditCard,
      number: "**** **** **** 1234",
      expiry: "12/25",
      isDefault: false,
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
          <h1 className="text-3xl font-bold">💳 Payment Methods</h1>
        </div>

        <Button className="w-full mb-6">
          <Plus className="h-4 w-4 mr-2" />
          Add Payment Method
        </Button>

        <div className="space-y-4">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <Card key={method.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{method.type}</h3>
                      <p className="text-sm text-muted-foreground">
                        {method.number}
                      </p>
                      {method.expiry && (
                        <p className="text-xs text-muted-foreground">
                          Expires {method.expiry}
                        </p>
                      )}
                      {method.isDefault && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded mt-1 inline-block">
                          Default
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;
