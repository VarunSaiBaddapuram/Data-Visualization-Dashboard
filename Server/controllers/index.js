import { reportModel } from "../models/index.js";

const sendResponse = (res, status, success, message, data = null) => {
  const payload = { success, message };
  if (data) payload.data = data;
  return res.status(status).json(payload);
};

const handleError = (res) => {
  return sendResponse(res, 500, false, "Internal Server Error");
};

const checkEmptyData = (res, data) => {
  if (!data || data.length === 0) {
    return sendResponse(res, 400, false, "No Data Found");
  }
  return null;
};

export const getAllData = async (_req, res) => {
  try {
    const allData = await reportModel.find();

    if (!allData || allData.length === 0) {
      return sendResponse(res, 400, false, "No data found");
    }

    return sendResponse(res, 200, true, "All data", allData);
  } catch {
    return handleError(res);
  }
};

export const filteredByYear = async (req, res) => {
  try {
    const { year } = req.params;

    if (year.length !== 4) {
      return sendResponse(res, 400, false, "Invalid year");
    }

    const data = await reportModel.find({
      $or: [
        { start_year: year },
        { end_year: year },
        { published: { $regex: year.toString(), $options: "i" } },
        { added: { $regex: year.toString(), $options: "i" } }
      ]
    });

    const error = checkEmptyData(res, data);
    if (error) return;

    return sendResponse(res, 200, true, `Filtered by year ${year}`, data);
  } catch {
    return handleError(res);
  }
};

const genericFilter = async (res, field, value, label) => {
  const data = await reportModel.find({
    [field]: { $regex: value, $options: "i" },
  });

  const error = checkEmptyData(res, data);
  if (error) return;

  return sendResponse(res, 200, true, `Filtered by ${label}: ${value}`, data);
};

export const filteredByTopic = (req, res) => {
  const { topic } = req.params;
  if (topic.length < 3) return sendResponse(res, 400, false, "Invalid topic");
  return genericFilter(res, "topic", topic, "topic");
};

export const filteredByTitle = (req, res) => {
  const { title } = req.params;
  if (title.length < 3) return sendResponse(res, 400, false, "Invalid title");
  return genericFilter(res, "title", title, "title");
};

export const filteredBySector = (req, res) => {
  const { sector } = req.params;
  if (sector.length < 3) return sendResponse(res, 400, false, "Invalid sector");
  return genericFilter(res, "sector", sector, "sector");
};

export const filteredByRegion = (req, res) => {
  const { region } = req.params;
  if (region.length < 3) return sendResponse(res, 400, false, "Invalid region");
  return genericFilter(res, "region", region, "region");
};

export const filteredByCountry = (req, res) => {
  const { country } = req.params;
  if (country.length < 3) return sendResponse(res, 400, false, "Invalid country");
  return genericFilter(res, "country", country, "country");
};

export const filteredByPestle = (req, res) => {
  const { pestle } = req.params;
  if (pestle.length < 3) return sendResponse(res, 400, false, "Invalid pestle");
  return genericFilter(res, "pestle", pestle, "pestle");
};

export const filteredBySource = (req, res) => {
  const { source } = req.params;
  if (source.length < 3) return sendResponse(res, 400, false, "Invalid source");
  return genericFilter(res, "source", source, "source");
};

export const filteredByIntensity = async (req, res) => {
  try {
    const { intensity } = req.params;
    const data = await reportModel.find({ intensity: parseInt(intensity) });

    const error = checkEmptyData(res, data);
    if (error) return;

    return sendResponse(res, 200, true, `Filtered by intensity: ${intensity}`, data);
  } catch {
    return handleError(res);
  }
};

export const filteredByLikelihood = async (req, res) => {
  try {
    const { likelihood } = req.params;
    const data = await reportModel.find({ likelihood: parseInt(likelihood) });

    const error = checkEmptyData(res, data);
    if (error) return;

    return sendResponse(res, 200, true, `Filtered by likelihood: ${likelihood}`, data);
  } catch {
    return handleError(res);
  }
};

export const filteredByAny = async (req, res) => {
  try {
    const { search } = req.params;

    if (search.length < 3) {
      return sendResponse(res, 400, false, "Invalid search");
    }

    const data = await reportModel.find({
      $or: [
        { sector: { $regex: search, $options: "i" } },
        { topic: { $regex: search, $options: "i" } },
        { insight: { $regex: search, $options: "i" } },
        { title: { $regex: search, $options: "i" } },
        { pestle: { $regex: search, $options: "i" } },
        { source: { $regex: search, $options: "i" } },
        { url: { $regex: search, $options: "i" } }
      ]
    });

    const error = checkEmptyData(res, data);
    if (error) return;

    return sendResponse(res, 200, true, `Filtered by search ${search}`, data);
  } catch {
    return handleError(res);
  }
};