import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

export function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  className,
}) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card
        className={cn(
          "overflow-hidden border-none bg-card/50 backdrop-blur-sm shadow-md hover:shadow-xl transition-all duration-300",
          className
        )}
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="p-2 bg-primary/10 rounded-lg">
            {Icon && <Icon className="h-4 w-4 text-primary" />}
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold tracking-tight">{value}</div>
          {description && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span
                className={cn(
                  "font-medium",
                  description.includes("+")
                    ? "text-green-500"
                    : description.includes("-")
                    ? "text-red-500"
                    : ""
                )}
              >
                {description}
              </span>
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
