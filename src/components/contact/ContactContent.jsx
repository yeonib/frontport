import QuestionList from "./QuestionList";
import QuestionForm from "./QuestionForm";

export default function ContactContent() {
  return (
    <section
      className="
        mx-auto
        max-w-8xl

        px-6
        md:px-8
      "
    >
      <div
        className="
          grid
          grid-cols-1

          lg:grid-cols-12

          gap-12
          lg:gap-16

          items-start
        "
      >

        {/* LEFT */}
        <div
          className="
            lg:col-span-5

            max-w-[620px]

            lg:pt-[55px]
          "
        >
          <QuestionList />
        </div>


        {/* RIGHT */}
        <div
          className="
            lg:col-span-6

            lg:col-start-7

            lg:-translate-x-45
          "
        >
          <QuestionForm />
        </div>


      </div>
    </section>
  );
}