// the link of «forgot my password» lands here when the service does not take the address of its own page: it is sent there with what it brings
if (/(^|[#&])(type=recovery|error=)/.test(location.hash)) location.replace('../password/' + location.hash)
