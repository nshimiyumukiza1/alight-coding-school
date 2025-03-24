import Application from "../models/application.model.js";

export const createApplication = async (req, res) => {
	const { age, address, phoneNumber, nationality, codingCamp } =
		req.body;
	const cvName = req.files.cv[0].filename;
	const certificateName = req.files.certificate[0].filename;
	const user = JSON.parse(req.body.user); 

	try {
		const application = await Application.create({
			age,
			address,
			phoneNumber,
			nationality,
			codingCamp,
			certificate: certificateName,
			cv: cvName,
			user,
		});
		res.status(201).json({ application, message: "Application submitted successfully" });
	} catch (error) {
		console.log(error);
		res.status(500).json({ message: error.message });
	}
};

export const getAllApplications = async (req, res) => {
	try {
		const applications = await Application.find({});
		res.status(200).json(applications);
	} catch(error) {
		console.log(error);
		res.status(500).json({ message: error.message });
	}
}

export const getApplication = async (req, res) => {
	 try {
			const { id } = req.params;
			const application = await Application.findById(id);
			res.status(200).json(application);
		} catch(error) {
			res.status(500).json({ message: error.message })
		}
}

export const getUserApplication = async (req, res) => {
	try {
		const { id } = req.params;
		const application = await Application.findOne({ "user._id": id });

		if (!application) {
			return res.status(404).json({ message: "Application not found" });
		}

		res.status(200).json(application);
	} catch(error) {
		res.status(500).json({ message: error.message })
	}
}

export const updateApplication = async (req, res) => {
	try {
			const { id } = req.params;
			const { status } = req.body;
			const application = await Application.findByIdAndUpdate(id, { status }, { new: true });
			if(!application) {
				return res.status(404).json({ message: "Application not found"});
			}
	
			res.status(200).json(application);
		} catch(error) {
			res.status(500).json({ message: error.message });
		}
}
