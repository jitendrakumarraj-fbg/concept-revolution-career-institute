import Link from "next/link";
import type { Course } from "@/lib/site";
import { revealDelay } from "@/lib/reveal";
import { Icon } from "./icons";

type CourseCardProps = {
  course: Course;
  index: number;
  href?: string;
};

export function CourseCard({
  course,
  index,
  href = "/admission#enquiry-form",
}: CourseCardProps) {
  return (
    <article
      data-reveal=""
      style={revealDelay(index)}
      className="card-lift group flex h-full flex-col rounded-[1.5rem] border border-brand-purple/10 bg-white p-6 shadow-soft"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-lilac text-brand-purple transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-purple group-hover:text-white">
          <Icon name={course.icon} className="h-5 w-5" />
        </span>
        <span
          aria-hidden="true"
          className="font-display text-2xl leading-none text-brand-purple/15"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl leading-tight text-brand-ink sm:text-2xl">
        {course.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-brand-muted">
        {course.description}
      </p>

      <Link
        href={href}
        className="mt-5 inline-flex items-center gap-2 self-start rounded-md text-[13px] font-bold text-brand-purple transition-colors hover:text-brand-magenta"
      >
        Enquire about this course
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  );
}
