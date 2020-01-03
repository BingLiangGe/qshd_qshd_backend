/**
 * 详情中的基本信息
 */
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'dva/router'
import { Row, Col, Form, Button, Modal, Input, message, Icon, Tooltip } from 'antd'
import { isReleaseVersion } from '../../components/permissionControl'
import { api } from '../../services/wxList'
import { getColumns } from '../../components/export'
import { columns } from './table'
import { connect } from 'dva'

const FormItem = Form.Item

const styles = {
    addBtnContainer: {
        display: "inline-block",
        marginLeft: "10px",
        fontSize: "18px",
        verticalAlign: "supter"
    },
    changeBtn: {
        padding: "0 10px",
        height: "auto"
    },
    out: {
        marginBottom: '25px',
        paddingTop: '10px',
        border: '1px solid #eee',
        borderRadius: '6px'
    },
    head: {
        width: '100%',
        borderBottom: '1px solid #eee',
        paddingBottom: '10px',
        marginBottom: '25px'
    },
    tie: {
        display: 'inline-block',
        fontSize: '17px',
        paddingLeft: '20px'
    },
    rig: {
        float: 'right',
        marginRight: '20px'
    },
    span: {
        width: "100%",
        minHeight: '4em',
        display: 'inline-block',
        lineHeight: "normal"
    }
}

const oldMsg = [
    {
        title: '设备品牌',
        dataIndex: 'mBrand',
        key: 'mBrand',
        render: t => t !== null ? t : "---"
    },
    {
        title: '设备型号',
        dataIndex: 'mModel',
        key: 'mModel',
        render: t => t !== null ? t : "---"
    },
    {
        title: '系统版本',
        dataIndex: 'mSystemVersion',
        key: 'mSystemVersion',
        render: t => t !== null ? t : "---"
    },
    {
        title: '微信版本号',
        dataIndex: 'mWxVersion',
        key: 'mWxVersion',
        render: t => t !== null ? t : "---"
    },
    {
        title: '设备像素比',
        dataIndex: 'mPixelRatio',
        key: 'mPixelRatio',
        render: t => t !== null ? t : "---"
    },
    {
        title: '屏幕尺寸',
        dataIndex: 'mScreen',
        key: 'mScreen',
        render: t => t !== null ? t : "---"
    },
    {
        title: '设备性能等级',
        dataIndex: 'mBenchmarkLevel',
        key: 'mBenchmarkLevel',
        render: t => t !== null ? t : "---"
    },
    {
        title: '地理位置的系统开关',
        dataIndex: 'mLocationEnabled',
        key: 'mLocationEnabled',
        render: t => t !== null ? t : "---"
    },
    {
        title: '允许微信使用定位的开关',
        dataIndex: 'mLocationAuthorized',
        key: 'mLocationAuthorized',
        render: t => t !== null ? t : "---"
    }
]

const itemCol = {
    labelCol: { span: 24 },
    wrapperCol: { span: 16 }
}

@connect(({ app, wxList }) => ({ user: app.user, display: wxList.detailDisplay }))
class BaseForm extends Component {
    constructor(props) {
        super(props)
        this.state = {
            visibleModal: 0,
            modalVal: ''
        }
    }

    showModal = (type) => {
        this.setState({
            visibleModal: type,
            modalVal: ""
        }, () => {
            this.refs.MobileInput.refs.input.focus()
        })

    }

    handleOk = (phone) => {
        const { modalVal } = this.state
        const { dispatch, id } = this.props
        if (!(/^1[3456789]\d{9}$/.test(modalVal))) {
            message.warning("手机号码有误，请重填")
            return false
        }
        if (phone === modalVal) {
            message.warning("新手机号码不能与旧手机号码一样")
            return false
        }
        new Promise(resolve => {
            dispatch({
                type: "wxList/updateMobile",
                payload: {
                    userId: id,
                    mobile: modalVal
                },
                resolve
            })
        }).then(res => {
            if (res === 1) {
                this.handleCancel()
            }
        })
    }

    handleCancel = () => {
        this.setState({
            visibleModal: 0
        })
    }

    testInputVal = (e) => {
        const val = e.target.value
        const reg = /\d/
        if (reg.test(val)) {
            this.setState({ modalVal: val })
        }
    }

    renderItem = (c) => {
        const { detailData, loading } = this.props
        const { modalVal, visibleModal } = this.state
        return (
            <Col span={7} offset={1} key={c.key}>
                <FormItem label={
                    <Row type="flex" justify="start" align="middle">
                        <Col>{c.title}</Col>
                        <Col>
                            {
                                c.dataIndex === "mobile" ?
                                    <div style={styles.addBtnContainer}>
                                        <Button type="primary" onClick={() => this.showModal(1)}
                                                style={styles.changeBtn}>修改</Button>
                                        <Modal
                                            title="修改手机号码"
                                            visible={visibleModal}
                                            onOk={() => this.handleOk(detailData[c.dataIndex])}
                                            confirmLoading={loading.effects[`wxList/updateMobile`]}
                                            onCancel={this.handleCancel}
                                            centered={true}
                                            width="300px"
                                        >
                                            <div style={{ "textAlign": "center" }}>
                                                <Input value={modalVal}
                                                       ref="MobileInput"
                                                       style={{ width: "70%" }}
                                                       onPressEnter={() => this.handleOk(detailData[c.dataIndex])}
                                                       disabled={loading.effects[`wxList/updateMobile`]}
                                                       onChange={this.testInputVal}/>
                                            </div>
                                        </Modal>
                                    </div>
                                    : null
                            }
                        </Col>
                    </Row>
                } {...itemCol}>
                    <span style={styles.span} className="overflow_wrap">
                        {c.render ? c.render(detailData[c.dataIndex], detailData) :
                            c.dataIndex === 'bindMobile' ?
                                (detailData.mobile ? '是' : '否') :
                                detailData[c.dataIndex === 'openid' ? 'openId' : c.dataIndex]
                        }
                    </span>
                </FormItem>
            </Col>
        )
    }
    renderOldMsgItem = (c) => {
        const { detailData } = this.props
        return (
            <Col span={7} offset={1} key={c.key}>
                <FormItem label={
                    <Row type="flex" justify="start" align="middle">
                        <Col>{c.title}</Col>
                        <Col>
                            {
                                c.dataIndex === "mBenchmarkLevel" ?
                                    <Tooltip title={<div>
                                        <p>取值为：-2 或 0（该设备无法运行小游戏）</p>
                                        <p>-1（性能未知）</p>
                                        <p>>=1（设备性能值，该值越高，设备性能越好，目前最高不到50</p>
                                    </div>}>
                                        <Icon type="question-circle-o" style={{ marginLeft: "3px" }}/>
                                    </Tooltip>
                                    : null
                            }
                        </Col>
                    </Row>
                } {...itemCol}>
                    <span style={styles.span} className="overflow_wrap">
                        {c.render ? c.render(detailData[c.dataIndex], detailData) :
                            detailData[c.dataIndex]
                        }
                    </span>
                </FormItem>
            </Col>
        )
    }

    render() {
        const { display } = this.props
        const newColumns = getColumns(columns, display)
        return (
            <div style={styles.out}>
                <div style={styles.head}>
                    <h3 style={styles.tie}>用户详情</h3>
                    <div style={styles.rig}>
                        <Link to="/wxList"><Button>返回列表</Button></Link>
                    </div>
                </div>
                <Row>
                    {newColumns.map(this.renderItem)}
                </Row>
                <div style={{borderTop: "1px solid rgb(221, 220, 220)", margin: "0 4.16% 4em"}}></div>
                <Row>
                    {oldMsg.map(this.renderOldMsgItem)}
                </Row>
            </div>
        )
    }
}

BaseForm.propTypes = {}

export default BaseForm
