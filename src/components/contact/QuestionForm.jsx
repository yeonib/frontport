"use client";

import { useState } from "react";

export default function QuestionForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSubmit = async (e) => {
  e.preventDefault();

  setStatus("sending");

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(form),
    });


    if (!response.ok) {
      throw new Error("전송 실패");
    }


    // SENDING 상태 유지
    await new Promise((resolve) =>
      setTimeout(resolve, 800)
    );


    setStatus("success");


    setForm({
      name: "",
      email: "",
      message: "",
    });


  } catch (error) {

    console.error(error);

    setStatus("error");

  }
};


  return (
    <section className="w-full max-w-[640px]">


      <form onSubmit={handleSubmit}>


        {/* Title */}
        <div className="mb-8">
          <p
            className="
              font-ba4n
              font-bold
              uppercase
              tracking-[0.03em]
              text-black
            "
          >
            (Leave a Question)
          </p>
        </div>



        {/* Name */}

        <div className="mb-7">

          <label
            className="
              mb-2
              block
              font-ba4n
              font-medium
              text-sm
              uppercase
              tracking-[0.03em]
              text-neutral-500
            "
          >
            Name
          </label>


          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"

            className="
              w-full
              border-0
              border-b
              border-neutral-300
              bg-transparent
              py-3
              font-ba4n
              text-base
              placeholder:text-neutral-400
              outline-none
              transition
              focus:border-black
            "
          />

        </div>




        {/* Email */}

        <div className="mb-7">

          <label
            className="
              mb-2
              block
              font-ba4n
              font-medium
              text-sm
              uppercase
              tracking-[0.03em]
              text-neutral-500
            "
          >
            Email (Optional)
          </label>


          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"

            className="
              w-full
              border-0
              border-b
              border-neutral-300
              bg-transparent
              py-3
              font-ba4n
              text-base
              placeholder:text-neutral-400
              outline-none
              transition
              focus:border-black
            "
          />

        </div>





        {/* Question */}

        <div>

          <label
            className="
              mb-2
              block
              font-ba4n
              font-medium
              text-sm
              uppercase
              tracking-[0.03em]
              text-neutral-500
            "
          >
            Question
          </label>



          <textarea
            rows={5}
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Leave your message..."

            className="
              w-full
              resize-none
              border-0
              border-b
              border-neutral-300
              bg-transparent
              py-3
              font-ba4n
              text-base
              placeholder:text-neutral-400
              outline-none
              transition
              focus:border-black
            "
          />

        </div>





        {/* Button + Status */}

        <div
          className="
            mt-10
            flex
            items-center
            flex-wrap
          "
        >


          <button
            type="submit"

            disabled={status === "sending"}

            className="
              group
              inline-flex
              items-center
              gap-3

              font-ba4n
              font-semibold
              text-base
              tracking-[0.02em]

              disabled:opacity-50
            "
          >


            {/* SEND */}

            <span
              className="
                relative
                inline-block
                overflow-hidden
                px-[2px]
              "
            >

              <span
                className="
                  absolute
                  top-0
                  bottom-0
                  left-[-105%]
                  w-[105%]

                  bg-[#E6DDFF]

                  transition-all
                  duration-500
                  ease-out

                  group-hover:left-0
                "
              />


              <span className="relative z-10">

                {
                  status === "sending"
                    ? "SENDING"
                    : "SEND"
                }

              </span>

            </span>



            {/* Arrow */}

            <span
              className="
                font-semibold

                transition-transform
                duration-300

                group-hover:translate-x-1
              "
            >
              →
            </span>


          </button>





          {/* Status */}

          {status === "success" && (
            <span
              className="
                ml-5

                font-ba4n
                text-sm

                text-neutral-500
              "
            >
              질문이 전달되었습니다.
            </span>
          )}



          {status === "error" && (
            <span
              className="
                ml-5

                font-ba4n
                text-sm

                text-red-500
              "
            >
              전송 중 오류가 발생했습니다.
            </span>
          )}



        </div>


      </form>


    </section>
  );
}