import cnchar from "cnchar"

const wxBankJson = [
    {
        "value": "ICBC",
        "text": "工商银行",
        "code": "1002"
    },
    {
        "value": "ABC",
        "text": "农业银行",
        "code": "1005"
    },
    {
        "value": "CCB",
        "text": "建设银行",
        "code": "1003"
    },
    {
        "value": "BOC",
        "text": "中国银行",
        "code": "1026"
    },
    {
        "value": "COMM",
        "text": "交通银行",
        "code": "1020"
    },
    {
        "value": "CMB",
        "text": "招商银行",
        "code": "1001"
    },
    {
        "value": "PSBC",
        "text": "邮政储蓄银行",
        "code": "1066"
    },
    {
        "value": "CMBC",
        "text": "民生银行",
        "code": "1006"
    },
    {
        "value": "SPABANK",
        "text": "平安银行",
        "code": "1010"
    },
    {
        "value": "CITIC",
        "text": "中信银行",
        "code": "1021"
    },
    {
        "value": "SPDB",
        "text": "浦发银行",
        "code": "1004"
    },
    {
        "value": "CIB",
        "text": "兴业银行",
        "code": "1009"
    },
    {
        "value": "CEB",
        "text": "光大银行",
        "code": "1022"
    },
    {
        "value": "GDB",
        "text": "广发银行",
        "code": "1027"
    },
    {
        "value": "HXBANK",
        "text": "华夏银行",
        "code": "1025"
    },
    {
        "value": "NBBANK",
        "text": "宁波银行",
        "code": "1056"
    },
    {
        "value": "BJBANK",
        "text": "北京银行",
        "code": "4836"
    },
    {
        "value": "SHBANK",
        "text": "上海银行",
        "code": "1024"
    },
    {
        "value": "NJCB",
        "text": "南京银行",
        "code": "1054"
    },
    {
        "value": "",
        "text": "长子县融汇村镇银行",
        "code": "4755"
    },
    {
        "value": "CSCB",
        "text": "长沙银行",
        "code": "4216"
    },
    {
        "value": "ZJTLCB",
        "text": "浙江泰隆商业银行",
        "code": "4051"
    },
    {
        "value": "ZYB",
        "text": "中原银行",
        "code": "4753"
    },
    {
        "value": "",
        "text": "企业银行（中国）",
        "code": "4761"
    },
    {
        "value": "SDEB",
        "text": "顺德农商银行",
        "code": "4036"
    },
    {
        "value": "HSBK",
        "text": "衡水银行",
        "code": "4752"
    },
    {
        "value": "CHANGZHI BANK",
        "text": "长治银行",
        "code": "4756"
    },
    {
        "value": "DATONG BANK",
        "text": "大同银行",
        "code": "4767"
    },
    {
        "value": "HNRCU",
        "text": "河南省农村信用社",
        "code": "4115"
    },
    {
        "value": "NXRCU",
        "text": "宁夏黄河农村商业银行",
        "code": "4150"
    },
    {
        "value": "SXRCU",
        "text": "山西省农村信用社",
        "code": "4156"
    },
    {
        "value": "ARCU",
        "text": "安徽省农村信用社",
        "code": "4166"
    },
    {
        "value": "GSRCU",
        "text": "甘肃省农村信用社",
        "code": "4157"
    },
    {
        "value": "TRCB",
        "text": "天津农村商业银行",
        "code": "4153"
    },
    {
        "value": "GXRCU",
        "text": "广西壮族自治区农村信用社",
        "code": "4113"
    },
    {
        "value": "",
        "text": "陕西省农村信用社",
        "code": "4108"
    },
    {
        "value": "SRCB",
        "text": "深圳农村商业银行",
        "code": "4076"
    },
    {
        "value": "",
        "text": "宁波鄞州农村商业银行",
        "code": "4052"
    },
    {
        "value": "ZJNX",
        "text": "浙江省农村信用社联合社",
        "code": "4764"
    },
    {
        "value": "JSRCU",
        "text": "江苏省农村信用社联合社",
        "code": "4217"
    },
    {
        "value": "",
        "text": "江苏紫金农村商业银行股份有限公司",
        "code": "4072"
    },
    {
        "value": "",
        "text": "北京中关村银行股份有限公司",
        "code": "4769"
    },
    {
        "value": "",
        "text": "星展银行（中国）有限公司",
        "code": "4778"
    },
    {
        "value": "",
        "text": "枣庄银行股份有限公司",
        "code": "4766"
    },
    {
        "value": "",
        "text": "海口联合农村商业银行股份有限公司",
        "code": "4758"
    },
    {
        "value": "",
        "text": "南洋商业银行（中国）有限公司",
        "code": "4763"
    }
]

function compare(property) {
    return function (obj1, obj2) {
        var val1 = obj1[property]
        var val2 = obj2[property]
        if (val1 < val2) { //正序
            return -1
        } else if (val1 > val2) {
            return 1
        } else {
            return 0
        }
    }
}

function getIndexBankJson() {
    let wxIconIndex = []
    for (let i in wxBankJson) {
        const idx = cnchar.spell(wxBankJson[i].text, "array", 'first', "up")[0]
        wxBankJson[i].index = idx
        wxIconIndex = [...wxIconIndex, idx]
    }

    const wxIndexBankJson = wxBankJson.sort(compare('index'))
    wxIconIndex = Array.from(new Set(wxIconIndex)).sort()
    return [wxIndexBankJson, wxIconIndex]
}

const [wxIndexBankJson, wxIconIndex] = getIndexBankJson()

export {
    wxBankJson,
    wxIndexBankJson,
    wxIconIndex
}