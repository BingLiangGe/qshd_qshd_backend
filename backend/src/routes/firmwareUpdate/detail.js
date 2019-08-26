import React, { Component } from "react"
import { connect } from "dva"
import { Card, Row, Col, Button } from "antd"
import { columns } from "./table"
import RulesModal from "./rulesModal"
import RulesTable from "./rulesTable"
import RulesFilter from "./rulesFilter"

const styles = {
    container: {
        width: '100%',
        minHeight: '400px',
        padding: '1px',
        overflow: 'hidden'
    },
    tabs: {
        padding: '0 17px',
    },
    col: {
        marginTop: '1em'
    },
    p: {
        lineHeight: '28px'
    },
    label: {
        marginBottom: '5px',
        marginTop: '1.5em'
    },
    bv: {
        textAlign: 'right',
        float: 'right'
    },
    back: {
        marginLeft: '1em'
    },
};


class Detail extends Component {
    constructor(props) {
        super(props)
        this.state = {
            queryData: {},
        }
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    componentDidMount() {
        const { dispatch, params: { record } } = this.props
        dispatch({
            type: 'firmwareUpdate/detail',
            payload: record,
        });
        dispatch({
            type: 'firmwareUpdate/macList',
            payload: {},
        });
    }

    renderCol(label, value, renderItem) {
        return (
            <Col xs={12} sm={8} md={8} lg={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                <p style={styles.p} className="overflow_wrap">{renderItem ? renderItem(value) : (value || "---")}</p>
            </Col>
        );
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'firmwareUpdate/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    edit = t => {
        const { loading } = this.props
        if (t && !t.id) return;
        if (!t && loading.effects["firmwareUpdate/create"]) return;
        const { dispatch, history } = this.props;
        dispatch({
            type: 'firmwareUpdate/editRule',
            payload: t
        });
        if (t) history.push(`/firmwareUpdate/${t.id}`);
    }

    add = () => {
        // 新增一个OTA
        const { dispatch } = this.props;
        dispatch({
            type: 'firmwareUpdate/editRule',
            payload: {
                id: null,
                name: ''
            }
        });
    }

    handleOk = t => {
        // 保存更改
        const { dispatch } = this.props;
        const action = {
            type: 'firmwareUpdate/create',
            payload: t
        };
        // if (t.id) {//编辑(暂时没有)
        //     action.type = 'firmwareUpdate/update';
        // }
        dispatch(action);
    }

    render() {
        const { firmwareUpdate, loading, dispatch, params } = this.props
        const { detailData, selectedRowKeys, ruleList, ruleCurrentItem, macList, cityList } = firmwareUpdate
        const { queryData } = this.state
        const detailRightButton = (
            <div style={styles.bv}>
                <Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
            </div>
        );

        return (
            <div className="content-inner">
                <Card
                    hoverable
                    title="固件详细信息"
                    bodyStyle={styles.container}
                    extra={detailRightButton}
                    loading={loading.effects["firmwareUpdate/detail"]}
                >
                    <div style={styles.tabs}>
                        <Row gutter={16}>
                            {
                                columns.map(item => {
                                    return item.key !== "opt" ?
                                        item.key === "type" || item.key === "status" ? this.renderCol(item.title, detailData[item.key], item.render) : this.renderCol(item.title, detailData[item.key])
                                        : null
                                })
                            }
                        </Row>
                        <Row>
                            {this.renderCol("柜子总数", detailData["cabinetCount"])}
                            {this.renderCol("升级成功", detailData["failCabinetCount"])}
                            {this.renderCol("升级失败", detailData["updateSuccessCabinetCount"])}
                        </Row>
                    </div>
                </Card>
                <br />
                <Card
                    hoverable
                    title="推送规则"
                    bodyStyle={styles.container}
                >
                    <div>   {/*style={styles.tabs}> */}
                        <RulesFilter
                            loading={loading}
                            new={this.add}
                            keys={selectedRowKeys}
                            firmwareUpdate={firmwareUpdate}
                            query={this.queryChange}
                            dispatch={dispatch}
                            exportTitle={'firmwareRulesExport'}
                        />
                        <RulesTable
                            style={styles.tabs}
                            select={this.select}
                            firmwareUpdate={firmwareUpdate}
                            selectedRowKeys={selectedRowKeys}
                            queryData={queryData}
                            loading={loading}
                            dispatch={dispatch}
                            exportTitle={'firmwareRulesExport'}
                        />
                        {
                            ruleCurrentItem ?
                                <RulesModal
                                    params={params}
                                    dispatch={dispatch}
                                    loading={loading}
                                    data={ruleCurrentItem}
                                    list={ruleList}
                                    macList={macList}
                                    cityList={cityList}
                                    onOk={this.handleOk}
                                    handleCancel={() => this.edit(null)}
                                />
                                : null
                        }
                    </div>
                </Card>
            </div>
        )
    }
}

export default connect(({ firmwareUpdate, loading }) => ({ firmwareUpdate, loading }))(Detail);