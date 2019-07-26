/**
 * 微信用户详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Card, Row, Col, Popconfirm, Button } from 'antd';
import Pc, { isReleaseVersion } from '@/components/permissionControl';
import { api } from '../../services/approvalList';
import { updateBase } from './updateBase';
import PopconfirmCustom from "@/components/PopconfirmCustom"

const styles = {
    marginBt: {
        marginBottom: "20px",
    },
    cols: {
        marginBottom: "10px",
        height: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
    },
    div: {
        textAlign: "center",
        fontSize: "1.4em",
        color: "#333",
    },
    content: {
        fontSize: "1.2em",
        color: "#666",
    }
}

@updateBase
class Detail extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            textAreaValue: "",
            approvalVisible: false,
        }

        this.approvalCancel = this.approvalCancel.bind(this)
        this.update = this.update.bind(this)
        this.renderModal = this.renderModal.bind(this)
        this.textAreaChange = this.textAreaChange.bind(this)
    }

    componentDidMount() {
        const { dispatch } = this.props;
        const { id } = this.props.params;
        dispatch({
            type: 'approvalList/detail',
            payload: id
        });
    }

    render() {
        const { params: { id }, loading, approvalList: { detailData } } = this.props;
        return (
            <div>
                <Card title="优惠券活动详情" bordered={false} style={styles.marginBt}>
                    {detailData && (
                        <Row>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>活动ID:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.couponId}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>活动名称:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.name}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>活动地区:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{(detailData.province || "不限") + " , " + (detailData.city || "不限")}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>活动日期:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{(detailData.grantStartTime || "---") + " - " + (detailData.grantEndTime || "---")}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>券种类:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.type === 0 ? "返点优惠券" : detailData.type === 1 ? "天数卷" : detailData.type === 2 ? "满减券" : "---"}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>面额:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.denomination}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>数量:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.grantNumber}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>每人限领:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.peopleLimitNumber}</div>
                            </Col>
                        </Row>
                    )}
                </Card>
                <Card title="财务详情" bordered={false} style={styles.marginBt}>
                    {detailData && (
                        <Row>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>单券折算:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.unitPrice ? detailData.unitPrice + "元" : "---"}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>总成本:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.totalCost ? detailData.totalCost + "元" : "---"}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>活动天数:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.activityDays ? detailData.activityDays + "天" : "---"}</div>
                            </Col>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>单日成本:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{detailData.oneDayCost ? detailData.oneDayCost + "元" : "---"}</div>
                            </Col>
                        </Row>
                    )}
                </Card>
                <Card title="审批详情" bordered={false} style={styles.marginBt}>
                    {detailData && (
                        // 0, 进行中/正常 1, 待审核 2, 已结束 3, 已拒绝 4,待发布 5，已下架
                        <Row>
                            <Col span={6} style={styles.cols}>
                                <div style={styles.div}>状态:</div>
                                <div style={{ ...styles.div, ...styles.content }}>{
                                    detailData.status === 0 ? "进行中" :
                                        detailData.status === 1 ? "待审核" :
                                            detailData.status === 2 ? "已结束" :
                                                detailData.status === 3 ? "已拒绝" :
                                                    detailData.status === 4 ? "待发布" :
                                                        detailData.status === 5 ? "已下架" :
                                                            "---"
                                }</div>
                            </Col>
                            {
                                detailData.status === 1 ?
                                    <Col span={18} style={styles.cols}>
                                        <Pc url={api.update}>
                                            <PopconfirmCustom
                                                title="确定要同意?"
                                                onPopOk={() => this.update(detailData.couponId, 1)}
                                            >
                                                <Button style={{ width: "100px", marginLeft: "30%" }} type="primary">同意</Button>
                                            </PopconfirmCustom>
                                        </Pc>
                                        <Pc url={api.update}>
                                            <Button style={{ width: "100px", marginLeft: "30%" }} onClick={() => this.setState({ approvalVisible: detailData.couponId })}>拒绝</Button>
                                        </Pc>
                                    </Col>
                                    :
                                    <Col span={18} style={styles.cols}>
                                        <div style={styles.div}>理由:</div>
                                        <div style={{ ...styles.div, ...styles.content }}>{detailData.refuseReason || "---"}</div>
                                    </Col>
                            }
                        </Row>
                    )}
                </Card>
                {this.renderModal()}
            </div>
        );
    }
}

Detail.propTypes = {

};

export default connect(
    ({ approvalList, loading }) => ({ approvalList, loading })
)(Detail);
