"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { CreateUserInput, createUserSchema } from "@repo/utils";
export default function Home() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
  });
  const onFormSubmit = async (data: CreateUserInput) => {
    console.log(data);
    try {
      const response = await axios.post("http://localhost:3000/users", data);
      console.log("RESPONSE", response);
    } catch (error) {
      console.log(error);
      throw new Error("Error while creaing user");
    }
  };
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="bg-white shadow-md rounded-xl p-8 w-full max-w-md flex flex-col gap-5"
      >
        <h1 className="text-2xl font-semibold text-gray-800">Create Account</h1>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            {...register("name")}
            type="text"
            placeholder="John Doe"
            className="border text-black border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <span className="text-xs text-red-500">{errors.name.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            {...register("email")}
            type="email"
            placeholder="john@example.com"
            className="border text-black border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <span className="text-xs text-red-500">{errors.email.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            {...register("password")}
            type="password"
            placeholder="••••••••"
            className="border text-black border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && (
            <span className="text-xs text-red-500">
              {errors.password.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
