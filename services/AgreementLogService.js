//import logModel from '../models/AgreementLogModel.js';
/*
const agreementLog = async (logData) => {
    try {
        console.log("Agreement Log Data:", logData);
        
        const newlog = await logModel.create({
            agr_id: logData.agr_id,
            usr_id: logData.usr_id,
            action: logData.action ? logData.action : 'created'
        });
        console.log("New Agreement Log Created:", newlog);
    } catch (error) {
        console.error("Error creating agreement log:", error);
    }
};

export { agreementLog };
*/