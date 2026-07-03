export default async function handler(req: any, res: any) {
  return res.status(200).json({ status: "healthy", message: "KOTO Yao Dominique API is fully operational" });
}
