import { use } from "react";

export default function Page({params,}: { params: Promise<{ id: string }>}) {
  const { id } = use(params);

  return <h1>{id}</h1>


}