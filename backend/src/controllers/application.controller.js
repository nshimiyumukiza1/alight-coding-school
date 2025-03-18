import Application from "../models/application.model.js";

export const createApplication = async (req, res) => {
	const { age, address, phoneNumber, nationality, codingCamp, userId } =
		req.body;
	const cvName = req.files.cv[0].filename;
	const certificateName = req.files.certificate[0].filename;

	try {
		const application = await Application.create({
			age,
			address,
			phoneNumber,
			nationality,
			codingCamp,
			certificate: certificateName,
			cv: cvName,
			userId,
		});
		res.status(201).json({ application, message: "Application submitted successfully" });
	} catch (error) {
		console.log(error);
		res.status(500).json({ message: error.message });
	}
};
