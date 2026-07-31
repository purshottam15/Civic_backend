const complaintService = require("../services/complaint.service");
const gemini=require("../Services/gemini.service")

const {
    successResponse,
    errorResponse,
} = require("../utils/response");

exports.createComplaint = async (req, res) => {
    try {

            const result =
        await gemini.verifyComplaintImage(
            req.file.path,
            req.body.complaint
        );

    if (!result.is_valid) {

        return errorResponse(
            res,
            result.reason,
            400
        );

    }

    res.json(result)


        // return successResponse(
        //     res,
        //     "Complaint submitted successfully"
        // );

    } catch (error) {
        console.log(error);

        return errorResponse(
            res,
            "Internal Server Error",
            500
        );
    }
};

exports.getMyComplaints = async (req, res) => {
    try {

        const complaints =
            await complaintService.getMyComplaints(
                req.user.id
            );

        return successResponse(
            res,
            "Complaints fetched successfully",
            complaints
        );

    } catch (err) {

        console.error(err);

        return errorResponse(
            res,
            "Internal Server Error",
            500
        );

    }
};

exports.getComplaintById = async (req, res) => {
    try {

        const complaint =
            await complaintService.getComplaintById(
                req.params.id,
                req.user.id
            );

        if (!complaint) {
            return errorResponse(
                res,
                "Complaint not found",
                404
            );
        }

        return successResponse(
            res,
            "Complaint fetched successfully",
            complaint
        );

    } catch (err) {

        console.error(err);

        return errorResponse(
            res,
            "Internal Server Error",
            500
        );

    }
};

exports.getComplaintHistory = async (req, res) => {
    try {

        const history =
            await complaintService.getStatusHistory(
                req.params.id,
                req.user.id
            );

        return successResponse(
            res,
            "Status history fetched successfully",
            history
        );

    } catch (err) {

        console.error(err);

        return errorResponse(
            res,
            "Internal Server Error",
            500
        );

    }
};




exports.getDashboardStats = async (req, res) => {
    try {

        const stats =
            await complaintService.getDashboardStats(
                req.user.id
            );

        return successResponse(
            res,
            "Dashboard fetched successfully",
            stats
        );

    } catch (err) {

        console.error(err);

        return errorResponse(
            res,
            "Internal Server Error",
            500
        );

    }
};