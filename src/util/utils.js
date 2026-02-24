const envBool = (envVarVal) => {
  return envVarVal == "true" ? true : false
}

module.exports = {envBool}
