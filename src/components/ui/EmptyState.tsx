import { Button } from "@/components/ui";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
};

export default function EmptyState({
  title,
  description,
  buttonText,
  buttonHref,
}: Props) {
  return (
    <div className="rounded-xl border bg-white py-20 text-center">

      <div className="text-5xl">
        📦
      </div>

      <h2 className="mt-4 text-xl font-semibold">
        {title}
      </h2>

      <p className="mt-2 text-slate-500">
        {description}
      </p>

      {buttonText && buttonHref && (
        <div className="mt-6">
          <Link href={buttonHref}>
            <Button>
              {buttonText}
            </Button>
          </Link>
        </div>
      )}

    </div>
  );
}