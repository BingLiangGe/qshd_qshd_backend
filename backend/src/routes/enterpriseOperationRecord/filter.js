import React, { Component } from 'react'
import { Button, Input, Modal, Select, message, Row, Col } from 'antd'
import DateRange from '../../components/dateRange'
import Export from '../../components/export'
import Pc from '../../components/permissionControl'
import { api } from '../../services/enterpriseOperationRecord'
import { columns } from './table'
import { options } from '../Doorfailure/filter'
import FilterBottons from "@/components/FilterBottons"
import { keyInputChange } from "@/utils/util"

const ButtonGroup = Button.Group

export const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select: {
        width: '10em',
        paddingLeft: '1em',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: '10px',
        paddingTop: '20px',
        display: 'inline-block'
    },
    marginBottom1em: {
        marginBottom: "0.8em"
    },
    searchArg: {
        width: '100%',
        padding: "0 1em"
    }
}

export const options1 = [
    { name: '流水号', value: 'tradeNo' },
    { name: '用户昵称', value: 'nickName' },
    { name: '用户ID', value: 'userID' },
    { name: '手机号码', value: 'mobile' }
]
export const options2 = [
    { name: '操作类型', value: '' },
    { name: '租金代缴', value: 4 },
    { name: '租金归还', value: 6 },
    { name: '余额充值', value: 8 },
    { name: '余额充值撤销', value: 10 },
    // { name: '财务撤销租金', value: 10 },
    { name: '电池找回租金退回', value: 13 }
]

export const options3 = [
    { name: '操作类型', value: '' },
    // { name: '无押金', value: 0 },
    // { name: '自费', value: 1 },
    // { name: '押金代缴', value: 2 },
    { name: '电池丢失', value: 7 },
    // { name: '押金退还', value: 3 },
    // { name: '租金代缴', value: 4 },
    // { name: '账户充值', value: 5 },
    // { name: '租金归还', value: 6 },
    // { name: '余额充值', value: 8 },
    { name: '保证金充值', value: 9 },
    // { name: '余额充值撤销', value: 10 },
    { name: '保证金充值撤销', value: 11 },
    { name: '电池找回保证金退回', value: 12 }
]

class Filter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key1: 'tradeNo',
            key2: '',
            keyWord: '',
            dateRange: []
        }
    }

    getQueryData() {
        const { keyWord, key1, key2, dateRange } = this.state
        let queryData = {
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
        }
        if (this.state.keyWord && this.state.keyWord != '') {
            queryData[this.state.key1] = this.state.keyWord
        }
        if (key2 != '') {
            queryData.payTypeIds = [key2]
        }
        return queryData
    }

    delete = () => {
        const { keys } = this.props
        this.setState({ modalVisible: false })
        this.props.delete(keys)
    }

    openModal = () => {
        const { keys } = this.props
        if (keys && keys.length) this.setState({ modalVisible: true })
        else message.warning('请选择要移入黑名单的用户')
    }

    dateChange = dateRange => {
        this.setState({ dateRange })
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })
    }
    keyChange1 = key => {
        this.setState({ key1: key })
    }
    keyChange2 = key => {
        this.setState({ key2: key })
    }

    search = () => {
        // 收集参数，调用上层
        let queryData = this.getQueryData()
        if (queryData.chargeOrderNo) {
            let regnum = /^[0-9]+.?[0-9]*$/
            if (!regnum.test(queryData.chargeOrderNo)) {
                message.warning('订单号检索只允许输入数字')
                return
            }
        }
        this.props.query(this.getQueryData())
    }


    reset = () => {
        const { keyWord, key1, key2, dateRange } = this.state
        // 清理参数，调用上层
        this.setState({
            key1: 'tradeNo',
            key2: '',
            keyWord: '',
            dateRange: ['', '']
        })
        this.props.query({
            nickname: '',
            gender: '',
            hasMobile: '',
            begin: '',
            end: ''
        })
    }

    onButtonClick = (type) => {
        const { dispatch } = this.props
        let arr = [4, 6, 8, 10, 13]
        if (type === 2) {
            arr = [7, 9, 11, 12]
        }
        this.setState({
            key1: 'tradeNo',
            key2: '',
            keyWord: '',
            dateRange: ['', '']
        }, () => {
            dispatch({
                type: "enterpriseOperationRecord/query",
                payLoad: {},
                payTypeIds: arr
            })
        })
    }

    render() {
        const { key1, key2, keyWord, dateRange, modalVisible } = this.state
        const { keys, exportTitle, payTypeIds, tableDisplay } = this.props
        const btnGroupTrigger = JSON.stringify(payTypeIds) === "[4,6,8,10,13]"
        const optionsAll = btnGroupTrigger ? options2 : options3
        return (
            <div className="filterPageMain">
                <Row style={styles.searchBox} gutter={8}>
                    <Col xs={24} sm={10} md={10} lg={6} style={styles.marginBottom1em}>
                        <Row gutter={8}>
                            <Col span={9}>
                                <Select style={styles.select} value={key1} onChange={this.keyChange1}>
                                    {options1.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                                </Select>
                            </Col>
                            <Col span={15}>
                                <Input
                                    onPressEnter={this.search}
                                    placeholder={'输入关键字'}
                                    style={styles.input}
                                    value={keyWord}
                                    onChange={(e) => {
                                        this.setState({ keyWord: keyInputChange(e, { int: this.state.key1 === "userID" }) })
                                    }}
                                />
                            </Col>
                        </Row>
                    </Col>
                    <Col xs={24} sm={14} md={14} lg={10} style={styles.marginBottom1em}>
                        <DateRange
                            defaultRange={[1, 7, 30, 0]}
                            defaultValue={dateRange}
                            onChange={this.dateChange}
                        />
                    </Col>
                    <Col xs={24} sm={24} md={12} lg={8} style={{
                        ...styles.marginBottom1em,
                        textAlign: window.innerWidth >= 1200 || window.innerWidth >= 768 ? "right" : "left"
                    }}>
                        <FilterBottons search={this.search} reset={this.reset}/>
                    </Col>


                </Row>
                <Row style={styles.searchArg} type="flex" justify="space-between">
                    <Col xs={12} sm={8} md={6} lg={4} style={styles.marginBottom1em}>
                        <Select value={key2} onChange={this.keyChange2} style={{ width: "150px" }}>
                            {optionsAll.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                        </Select>
                    </Col>
                </Row>
                <div>
                    <div style={styles.tie}>
                        <ButtonGroup>
                            <Button
                                type={btnGroupTrigger ? "primary" : "default"}
                                onClick={() => this.onButtonClick(1)}
                            >余额流水记录</Button>
                            <Button
                                type={!btnGroupTrigger ? "primary" : "default"}
                                onClick={() => this.onButtonClick(2)}
                            >保证金流水记录</Button>
                        </ButtonGroup>
                    </div>
                    <div style={styles.bv}>
                        <Export
                            tableDisplay={tableDisplay}
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                        />
                        {/*<Pc url={api.movein}>*/}
                        {/*<Button onClick={this.openModal} icon="close" className="opt-but">移入黑名单</Button>*/}
                        {/*</Pc>*/}
                    </div>
                </div>

                <Modal
                    title="移入黑名单"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要将选中的用户移入黑名单？
                </Modal>
            </div>
        )
    }
}

Filter.propTypes = {}

export default Filter
