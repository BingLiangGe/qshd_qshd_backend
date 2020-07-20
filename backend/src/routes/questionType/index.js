/**
 * Created by C:\Users\admin on 2020/05/08.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import { Row, Col, Input, Select, Button } from 'antd'
import AddModal from "./addModal"
import { customDebounce } from '@/utils/util'

const { Option } = Select
const styles = {
    but: {
        marginRight: '1em'
    },
}

const defaultData = () => ({
    typeName: '',
    queryData: {
        isTop: '',
        typeName: ''
    }
})

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = defaultData()
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    reloadList = () => {
        const { queryData, typeName } = this.state
        this.queryChange({ ...queryData, typeName, random: Math.random() })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'questionType/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    render() {
        const { queryData, typeName } = this.state
        const { questionType, loading, dispatch } = this.props
        const { selectedRowKeys } = questionType
        return (
            <div className="content-inner">
                {/* <Filter
                    reloadList={this.reloadList}
                    keys={selectedRowKeys}
                    FAQList={FAQList}
                    queryData={queryData}
                    query={this.queryChange}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'FAQListExport'}
                /> */}
                <Row type="flex" justify="space-between">
                    <Col style={{whiteSpace: 'nowrap'}}>
                        <Input
                         style={{width: 200}}
                            placeholder='请输入类型名称'
                            value={typeName}
                            onChange={e => this.setState({typeName: e.target.value})}
                        />
                        <Select style={{width: 200, marginLeft: 20}} placeholder='是否置顶' value={queryData.isTop}
                        onChange={val => this.setState({queryData: {...this.state.queryData, isTop: val}})}>
                            <Option value={''}>全部</Option>
                            <Option value={1}>置顶</Option>
                            <Option value={0}>未置顶</Option>
                        </Select>
                    </Col>
                    <Col>
                        <Button
                            type="primary"
                            style={styles.but}
                            icon="search"
                            className="search"
                            onClick={this.reloadList}
                        >搜索</Button>
                        <Button icon="sync" style={styles.but} onClick={() => this.setState(defaultData())}>重置</Button>
                        <Button icon="reload" onClick={this.reloadList}>刷新</Button>
                    </Col>
                </Row>
                {/* <AddModal dispatch={dispatch} ctrlType={1} loading={loading} reloadList={this.reloadList}/> */}
                <Table
                    reloadList={this.reloadList}
                    select={this.select}
                    questionType={questionType}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'FAQListExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ questionType, app, loading }) => ({ questionType, productId: app.productId, loading })
)(Index)
