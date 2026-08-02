import { Button } from "@/components/ui";
import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

export default function PageHeader({
  title,
  description,
  buttonText,
  buttonHref,
}: Props) {
  return (
    <div className="mb-6 flex items-center justify-between">

      <div>
        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        {description && (
          <p className="mt-1 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {buttonText && buttonHref && (
        <Link href={buttonHref}>
          <Button>
            {buttonText}
          </Button>
        </Link>
      )}

    </div>
  );
}