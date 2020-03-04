import React from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'
import { FilterItem } from '../../components'
import { Form, Button, Row, Col, DatePicker, Input, Cascader, Switch } from 'antd'
import FillterComponent from "@/components/pages/FillterComponent"
import CustomTreeSelectSection from "@/components/CustomTreeSelectSection"

const Search = Input.Search
const { RangePicker } = DatePicker

const ColProps = {
    xs: 24,
    sm: 12,
    style: {
        marginBottom: 16
    }
}

const TwoColProps = {
    ...ColProps,
    xl: 96
}

const options = [
    { name: '账号', value: 'username' },
    { name: '手机号', value: 'mobile' }
]

const Filter = (
    {
        departmentId,
        dispatch,
        lowerleveldepartment,
        userRelationData,
        onAdd,
        isMotion,
        switchIsMotion,
        onFilterChange,
        filter,
        onDel,
        form: {
            getFieldDecorator,
            getFieldsValue,
            setFieldsValue
        },
        searchQuery
    }
) => {
    let CustomTreeSelectSectionRef = null
    const key = "username"

    const handleSubmit = () => {
        const fields = getFieldsValue()
        onFilterChange(fields)
    }

    const handleChange = (key, values) => {
        const fields = getFieldsValue()
        fields[key] = values
        setFieldsValue(fields)
    }

    const handleReset = () => {
        const fields = getFieldsValue()
        for (const item in fields) {
            if ({}.hasOwnProperty.call(fields, item)) {
                if (fields[item] instanceof Array) {
                    fields[item] = []
                } else {
                    fields[item] = undefined
                }
            }
        }
        setFieldsValue(fields)
        handleSubmit()
    }


    const { username, address } = filter

    const initialCtime = []
    if (filter.createTime && filter.createTime[0]) {
        initialCtime[0] = moment(filter.createTime[0])
    }
    if (filter.createTime && filter.createTime[1]) {
        initialCtime[1] = moment(filter.createTime[1])
    }

    const dataErgodic = (data, id, item) => {
        data.forEach((PItem, PIndex) => {
            if (id === PItem.id) {
                if (!PItem.children || !PItem.children.length) {
                    PItem.children = item
                }
                return
            } else {
                if (PItem.children && PItem.children instanceof Array && PItem.children.length) {
                    dataErgodic(PItem.children, id, item)
                }
            }
        })
        return data
    }

    const queryLowerleveldepartment = async (id, callback) => {
        new Promise((resolve, reject) => {
            dispatch({
                type: "sysUser/getLowerleveldepartment",
                payload: id,
                resolve
            })
        }).then(res => {
            callback && callback(res, (newData) => {
                dispatch({
                    type: "sysUser/set",
                    payload: {
                        lowerleveldepartment: newData
                    }
                })
            })
            // const newVal = dataErgodic(lowerleveldepartment, id, res)
            // dispatch({
            //     type: "sysUser/set",
            //     payload: {
            //         lowerleveldepartment: newVal
            //     }
            // })

        })
    }

    const changeTreeSelectValue = (val) => {
        dispatch({
            type: "sysUser/set",
            payload: {
                departmentId: val
            }
        })
    }

    const resetCallBack = (state) => {
        // TODO 清除树选择器
        CustomTreeSelectSectionRef && CustomTreeSelectSectionRef.onSelect(null)
    }

    return (
        <Row gutter={24} style={{ marginBottom: '1em' }}>
            <FillterComponent
                searchInput={{
                    options,
                    key
                }}
                searchButtons={{ searchCallBack: searchQuery, resetCallBack }}
                otherParams={{ departmentId }}
            >
                <div style={{ width: "30em", paddingLeft: '1em' }}>
                    <CustomTreeSelectSection
                        ref={el => CustomTreeSelectSectionRef = el}
                        changeTreeSelectValue={changeTreeSelectValue}
                        treeData={lowerleveldepartment}
                        query={queryLowerleveldepartment}
                    />
                </div>
            </FillterComponent>
            {/* <Col {...ColProps} xl={{ span: 4 }} md={{ span: 8 }}>
				{getFieldDecorator('username', { initialValue: username })(<Search placeholder="搜索名字"  onSearch={handleSubmit} />)}
			</Col>
			<Col {...ColProps} xl={{ span: 6 }} md={{ span: 8 }} sm={{ span: 12 }}>
				<FilterItem label="添加时间">
				{getFieldDecorator('createTime', { initialValue: initialCtime })(
					<RangePicker style={{ width: '100%' }}  onChange={handleChange.bind(null, 'createTime')} />
				)}
				</FilterItem>
			</Col>
			<Col {...TwoColProps} xl={{ span: 10 }} md={{ span: 24 }} sm={{ span: 24 }}>
				<div style={{ textAlign: 'right' }}>
					<div >
						<Button type="primary"  className="margin-right" onClick={handleSubmit} icon="search" className="search">搜索</Button>
						<Button  onClick={handleReset} icon="sync">重置</Button>
					</div>
					<div>
						<Button  type="ghost" onClick={onAdd}icon="plus" className="opt-but">添加</Button>
					</div>
				</div>
			</Col> */}
            <div style={{ textAlign: 'right' }}>
                <Button type="primary" onClick={onAdd} icon="plus" className="opt-but">添加</Button>
                <Button type="primary" onClick={onDel} icon="delete" className="opt-but">删除</Button>
            </div>
        </Row>
    )
}

Filter.propTypes = {
    onAdd: PropTypes.func,
    isMotion: PropTypes.bool,
    switchIsMotion: PropTypes.func,
    form: PropTypes.object,
    filter: PropTypes.object,
    onFilterChange: PropTypes.func,
    userRelationData: PropTypes.array
}

export default Form.create()(Filter)