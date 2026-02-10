export default async function handler(req, res) {
  const ORIGINAL_API = "https://wtsp-unban-tool.kesug.com/?number=";
  const POWERED_BY = "PROFESSOR USMAN";

  const number = req.query.number;

  if (!number) {
    return res.status(400).json({
      success: false,
      error: "Number parameter missing"
    });
  }

  try {
    const response = await fetch(ORIGINAL_API + encodeURIComponent(number), {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const data = await response.json();

    const r =
      data?.result?.[0] ||
      data?.result ||
      data;

    return res.json({
      success: true,
      details: {
        mobile: r?.mobile || null,
        name: r?.name || null,
        cnic: r?.cnic || null,
        address: r?.address || null
      },
      powered_by: POWERED_BY
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Failed to fetch original API"
    });
  }
                                 }
