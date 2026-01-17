const { Sequelize } = require('sequelize');
const sequelize = require('../db'); // your sequelize connection

// Import models
const AgreementDetails = require('./AgreementDetailsModel');
const Participant = require('./AgreementParticipant');
const AgreementAmendment = require('./AmendmentModel');
const User = require('./UserModel');
const AgreementFiles = require('./AgreementFilesModel');
const BlogModel = require('./BlogModel');


// Set up associations
AgreementAmendment.hasMany(Participant, { foreignKey: 'amd_id' });
Participant.belongsTo(AgreementAmendment, { foreignKey: 'amd_id' });


// Set up associations
User.hasMany(Participant, { foreignKey: 'usr_id' });
Participant.belongsTo(User, { foreignKey: 'usr_id' });


AgreementDetails.hasMany(Participant, {
  foreignKey: 'agr_id',
  sourceKey: 'agr_id'
});

User.hasMany(AgreementDetails, {
  foreignKey: 'usr_id',
  sourceKey: 'usr_id',
  as: 'agreement_details' 
});

Participant.belongsTo(AgreementDetails, {
  foreignKey: 'agr_id',
  targetKey: 'agr_id'
});

AgreementDetails.hasMany(AgreementFiles, {
  foreignKey: 'agr_id',
  targetKey: 'agr_id'
})
AgreementFiles.belongsTo(AgreementDetails, {
  foreignKey: 'agr_id',
  targetKey: 'agr_id',
});

BlogModel.belongsTo(User, { foreignKey: 'usr_id' });

// Export all
module.exports = {
  sequelize,
  Participant,
  AgreementAmendment,
  User,
  AgreementFiles
};
