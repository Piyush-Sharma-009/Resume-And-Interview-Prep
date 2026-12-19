import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useCallback, useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context.js"
import { useParams } from "react-router"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport);
            return response;
        } finally {
            setLoading(false)
        }
    }

    const getReportById = useCallback(async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        return response?.interviewReport || null
    }, [setLoading, setReport])

    const getReports = useCallback(async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReports || []
    }, [setLoading, setReports])

    const getResumePdf = async (interviewReportId) => {
        let pdfBlob
        try {
            pdfBlob = await generateResumePdf({ interviewReportId })
        } catch (error) {
            if (error.response?.data instanceof Blob) {
                const errorBody = await error.response.data.text()
                let message = "Unable to generate the resume PDF."
                try {
                    const errorData = JSON.parse(errorBody)
                    message = errorData.message || message
                } catch {
                    // Use a generic message when the server response isn't JSON.
                }
                throw new Error(message)
            }
            throw error
        }

        if (!(pdfBlob instanceof Blob)) {
            throw new Error("The server did not return a PDF file.")
        }

        const pdfSignature = await pdfBlob.slice(0, 5).text()
        if (pdfSignature !== "%PDF-") {
            throw new Error("The server returned an invalid PDF file.")
        }

        const url = window.URL.createObjectURL(pdfBlob)
        const link = document.createElement("a")
        link.href = url
        link.download = `resume_${interviewReportId}.pdf`
        try {
            document.body.appendChild(link)
            link.click()
        } finally {
            link.remove()
            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId, getReportById, getReports ])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }

}